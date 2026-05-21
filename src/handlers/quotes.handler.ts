import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { getStockQuote } from '../services/financial.service';
import { getCached, setCache } from '../services/cache.service';
import { ApiResponse, StockQuote } from '../types';

const CACHE_TTL = 60; // 1 minute

export async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
  const symbol = event.pathParameters?.symbol?.toUpperCase();

  if (!symbol) {
    return respond(400, { success: false, error: 'Symbol is required', timestamp: now() });
  }

  try {
    const cacheKey = `quote:${symbol}`;
    const cached = await getCached<StockQuote>(cacheKey);

    if (cached) {
      return respond(200, { success: true, data: cached, timestamp: now() });
    }

    const quote = await getStockQuote(symbol);
    await setCache(cacheKey, quote, CACHE_TTL);

    return respond(200, { success: true, data: quote, timestamp: now() });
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
