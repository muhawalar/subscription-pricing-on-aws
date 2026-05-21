import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { getExchangeRate } from '../services/financial.service';
import { getCached, setCache } from '../services/cache.service';
import { ApiResponse, ExchangeRate } from '../types';

const CACHE_TTL = 300; // 5 minutes

export async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
  const base = event.pathParameters?.base?.toUpperCase();
  const target = event.pathParameters?.target?.toUpperCase();

  if (!base || !target) {
    return respond(400, { success: false, error: 'Base and target currencies are required', timestamp: now() });
  }

  try {
    const cacheKey = `exchange:${base}:${target}`;
    const cached = await getCached<ExchangeRate>(cacheKey);

    if (cached) {
      return respond(200, { success: true, data: cached, timestamp: now() });
    }

    const rate = await getExchangeRate(base, target);
    await setCache(cacheKey, rate, CACHE_TTL);

    return respond(200, { success: true, data: rate, timestamp: now() });
  } catch (error: any) {
    return respond(500, { success: false, error: error.message, timestamp: now() });
  }
}

function respond(statusCode: number, body: ApiResponse<any>): APIGatewayProxyResult {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

function now(): string {
  return new Date().toISOString();
}
