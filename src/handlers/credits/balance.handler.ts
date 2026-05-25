import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { getAccount, getTransactions } from '../../services/credits/credit.service';
import { PLAN_LIMITS } from '../../types/credits';

export async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
  const userId = event.requestContext.identity?.apiKeyId;
  if (!userId) return respond(401, { error: 'Unauthorized' });

  const account = await getAccount(userId);
  if (!account) return respond(404, { error: 'Account not found' });

  const planLimits = PLAN_LIMITS[account.plan];
  const transactions = await getTransactions(userId, 10);

  return respond(200, {
    account: {
      plan: account.plan,
      creditsTotal: account.creditsTotal === -1 ? 'unlimited' : account.creditsTotal,
      creditsUsed: account.creditsUsed,
      creditsRemaining: account.creditsTotal === -1 ? 'unlimited' : account.creditsRemaining,
      usagePercent: account.creditsTotal === -1 ? 0 : Math.round((account.creditsUsed / account.creditsTotal) * 100),
      resetDate: account.resetDate,
      pricePerMonth: planLimits.pricePerMonth,
    },
    recentTransactions: transactions,
  });
}

function respond(statusCode: number, body: unknown): APIGatewayProxyResult {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}
