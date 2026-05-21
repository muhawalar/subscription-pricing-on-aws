import axios from 'axios';
import { SSMClient, GetParameterCommand } from '@aws-sdk/client-ssm';
import { StockQuote, ExchangeRate, HistoricalDataPoint } from '../types';

const ALPHA_VANTAGE_BASE = 'https://www.alphavantage.co/query';
const ssmClient = new SSMClient({});

let cachedApiKey: string | null = null;

async function getApiKey(): Promise<string> {
  if (cachedApiKey) return cachedApiKey;
  const result = await ssmClient.send(new GetParameterCommand({
    Name: process.env.ALPHA_VANTAGE_KEY_PARAM || '/financial-api/alpha-vantage-key',
    WithDecryption: true,
  }));
  cachedApiKey = result.Parameter?.Value || 'demo';
  return cachedApiKey;
}

export async function getStockQuote(symbol: string): Promise<StockQuote> {
  const apiKey = await getApiKey();
  const { data } = await axios.get(ALPHA_VANTAGE_BASE, {
    params: {
      function: 'GLOBAL_QUOTE',
      symbol,
      apikey: apiKey,
    },
  });

  const quote = data['Global Quote'];
  if (!quote || !quote['05. price']) {
    throw new Error(`No data found for symbol: ${symbol}`);
  }

  return {
    symbol: quote['01. symbol'],
    price: parseFloat(quote['05. price']),
    change: parseFloat(quote['09. change']),
    changePercent: parseFloat(quote['10. change percent']?.replace('%', '')),
    high: parseFloat(quote['03. high']),
    low: parseFloat(quote['04. low']),
    volume: parseInt(quote['06. volume']),
    timestamp: quote['07. latest trading day'],
  };
}

export async function getExchangeRate(base: string, target: string): Promise<ExchangeRate> {
  const apiKey = await getApiKey();
  const { data } = await axios.get(ALPHA_VANTAGE_BASE, {
    params: {
      function: 'CURRENCY_EXCHANGE_RATE',
      from_currency: base,
      to_currency: target,
      apikey: apiKey,
    },
  });

  const rate = data['Realtime Currency Exchange Rate'];
  if (!rate) {
    throw new Error(`No exchange rate found for ${base}/${target}`);
  }

  return {
    base: rate['1. From_Currency Code'],
    target: rate['3. To_Currency Code'],
    rate: parseFloat(rate['5. Exchange Rate']),
    timestamp: rate['6. Last Refreshed'],
  };
}

export async function getHistoricalData(symbol: string): Promise<HistoricalDataPoint[]> {
  const apiKey = await getApiKey();
  const { data } = await axios.get(ALPHA_VANTAGE_BASE, {
    params: {
      function: 'TIME_SERIES_DAILY',
      symbol,
      outputsize: 'compact',
      apikey: apiKey,
    },
  });

  const timeSeries = data['Time Series (Daily)'];
  if (!timeSeries) {
    throw new Error(`No historical data found for symbol: ${symbol}`);
  }

  return Object.entries(timeSeries).map(([date, values]: [string, any]) => ({
    date,
    open: parseFloat(values['1. open']),
    high: parseFloat(values['2. high']),
    low: parseFloat(values['3. low']),
    close: parseFloat(values['4. close']),
    volume: parseInt(values['5. volume']),
  }));
}
