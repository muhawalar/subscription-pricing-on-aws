import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, GetCommand, UpdateCommand, PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { CreditAccount, CreditTransaction, CreditPlan, PLAN_LIMITS, MODEL_COSTS } from '../../types/credits';
import { randomUUID } from 'crypto';

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const CREDITS_TABLE = process.env.CREDITS_TABLE!;
const TRANSACTIONS_TABLE = process.env.TRANSACTIONS_TABLE!;

export async function getAccount(userId: string): Promise<CreditAccount | null> {
  const result = await client.send(new GetCommand({
    TableName: CREDITS_TABLE,
    Key: { userId },
  }));
  return (result.Item as CreditAccount) || null;
}

export async function createAccount(userId: string, plan: CreditPlan): Promise<CreditAccount> {
  const limits = PLAN_LIMITS[plan];
  const account: CreditAccount = {
    userId,
    plan,
    creditsTotal: limits.credits,
    creditsUsed: 0,
    creditsRemaining: limits.credits,
    resetDate: getNextResetDate(),
    createdAt: new Date().toISOString(),
  };

  await client.send(new PutCommand({ TableName: CREDITS_TABLE, Item: account }));
  return account;
}

export async function deductCredits(userId: string, model: string, inputTokens: number, outputTokens: number): Promise<{ success: boolean; creditsDeducted: number; remaining: number }> {
  const cost = calculateCost(model, inputTokens, outputTokens);
  const account = await getAccount(userId);

  if (!account) return { success: false, creditsDeducted: 0, remaining: 0 };

  // Unlimited plan
  if (account.creditsTotal === -1) {
    await recordTransaction(userId, 'debit', cost, model, `${inputTokens} in / ${outputTokens} out`);
    return { success: true, creditsDeducted: cost, remaining: -1 };
  }

  if (account.creditsRemaining < cost) {
    return { success: false, creditsDeducted: 0, remaining: account.creditsRemaining };
  }

  await client.send(new UpdateCommand({
    TableName: CREDITS_TABLE,
    Key: { userId },
    UpdateExpression: 'SET creditsUsed = creditsUsed + :cost, creditsRemaining = creditsRemaining - :cost',
    ConditionExpression: 'creditsRemaining >= :cost',
    ExpressionAttributeValues: { ':cost': cost },
  }));

  await recordTransaction(userId, 'debit', cost, model, `${inputTokens} in / ${outputTokens} out`);

  return { success: true, creditsDeducted: cost, remaining: account.creditsRemaining - cost };
}

export async function resetCredits(userId: string): Promise<void> {
  const account = await getAccount(userId);
  if (!account) return;

  const limits = PLAN_LIMITS[account.plan];
  await client.send(new UpdateCommand({
    TableName: CREDITS_TABLE,
    Key: { userId },
    UpdateExpression: 'SET creditsUsed = :zero, creditsRemaining = :total, resetDate = :nextReset',
    ExpressionAttributeValues: {
      ':zero': 0,
      ':total': limits.credits,
      ':nextReset': getNextResetDate(),
    },
  }));

  await recordTransaction(userId, 'reset', limits.credits, 'system', 'Monthly credit reset');
}

export async function getTransactions(userId: string, limit = 20): Promise<CreditTransaction[]> {
  const result = await client.send(new QueryCommand({
    TableName: TRANSACTIONS_TABLE,
    KeyConditionExpression: 'userId = :uid',
    ExpressionAttributeValues: { ':uid': userId },
    ScanIndexForward: false,
    Limit: limit,
  }));
  return (result.Items as CreditTransaction[]) || [];
}

export function calculateCost(model: string, inputTokens: number, outputTokens: number): number {
  const costs = MODEL_COSTS[model] || MODEL_COSTS['claude-haiku'];
  return Math.ceil((inputTokens / 1000) * costs.inputPer1K + (outputTokens / 1000) * costs.outputPer1K);
}

async function recordTransaction(userId: string, type: 'debit' | 'credit' | 'reset', amount: number, model: string, description: string): Promise<void> {
  const transaction: CreditTransaction = {
    userId,
    transactionId: `${Date.now()}_${randomUUID().slice(0, 8)}`,
    type,
    amount,
    model,
    description,
    timestamp: new Date().toISOString(),
  };
  await client.send(new PutCommand({ TableName: TRANSACTIONS_TABLE, Item: transaction }));
}

function getNextResetDate(): string {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return next.toISOString().split('T')[0];
}
