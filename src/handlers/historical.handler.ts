import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { getHistoricalData } from '../services/financial.service';
import { getCached, setCache } from '../services/cache.service';
import { ApiResponse, HistoricalDataPoint } from '../types';

const CACHE_TTL = 3600; // 1 hour

export async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
  const symbol = event.pathParameters?.symbol?.toUpperCase();

  if (!symbol) {
    return respond(400, { success: false, error: 'Symbol is required', timestamp: now() });
  }

  try {
    const cacheKey = `historical:${symbol}`;
    const cached = await getCached<HistoricalDataPoint[]>(cacheKey);

    if (cached) {
      return respond(200, { success: true, data: cached, timestamp: now() });
    }

    const history = await getHistoricalData(symbol);
    await setCache(cacheKey, history, CACHE_TTL);

    return respond(200, { success: true, data: history, timestamp: now() });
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
