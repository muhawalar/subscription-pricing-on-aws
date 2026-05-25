import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { getAccount, deductCredits } from '../../services/credits/credit.service';

export async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
  const userId = event.requestContext.identity?.apiKeyId;
  if (!userId) return respond(401, { error: 'Unauthorized' });

  const body = JSON.parse(event.body || '{}');
  const { prompt, model = 'claude-haiku' } = body;

  if (!prompt) return respond(400, { error: 'prompt is required' });

  // Check credit balance
  const account = await getAccount(userId);
  if (!account) return respond(404, { error: 'Account not found' });

  if (account.creditsTotal !== -1 && account.creditsRemaining <= 0) {
    return respond(402, {
      error: 'Insufficient credits',
      creditsRemaining: 0,
      resetDate: account.resetDate,
      upgrade: 'Visit /pricing to upgrade your plan',
    });
  }

  // Call LLM (simulated — replace with Bedrock call)
  const inputTokens = Math.ceil(prompt.length / 4);
  const outputTokens = Math.ceil(inputTokens * 1.5); // simulated
  const completion = `This is a simulated response for: "${prompt.slice(0, 50)}..."`;

  // Deduct credits
  const result = await deductCredits(userId, model, inputTokens, outputTokens);
  if (!result.success) {
    return respond(402, {
      error: 'Insufficient credits for this request',
      creditsRemaining: result.remaining,
      estimatedCost: result.creditsDeducted,
    });
  }

  return respond(200, {
    completion,
    model,
    usage: {
      inputTokens,
      outputTokens,
      creditsUsed: result.creditsDeducted,
      creditsRemaining: result.remaining,
    },
  });
}

function respond(statusCode: number, body: unknown): APIGatewayProxyResult {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}
