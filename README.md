# Financial Data API

Subscription-based Financial Data API built with AWS API Gateway usage plans, Lambda, DynamoDB, and ElastiCache Redis.

## Architecture

```
Client → API Gateway (API Key + Usage Plan) → Lambda → ElastiCache Redis (cache)
                                                    → Alpha Vantage (upstream)
                                                    → DynamoDB (historical store)
```

## Subscription Tiers

| Tier  | Rate Limit | Burst | Daily Quota |
|-------|-----------|-------|-------------|
| Free  | 1 req/sec | 5     | 100         |
| Basic | 5 req/sec | 20    | 5,000       |
| Pro   | 20 req/sec| 50    | 50,000      |

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/quotes/{symbol}` | Real-time stock quote |
| GET | `/exchange-rates/{base}/{target}` | Currency exchange rate |
| GET | `/historical/{symbol}` | Historical daily prices |

## Setup

```bash
# Install dependencies
npm install

# Set Alpha Vantage API key (get free key at https://www.alphavantage.co/support/#api-key)
export ALPHA_VANTAGE_API_KEY=your_key_here

# Deploy
npx cdk bootstrap
npx cdk deploy
```

## Usage

```bash
# Get stock quote (replace API_KEY with your actual key from deployment output)
curl -H "x-api-key: YOUR_API_KEY" https://your-api-id.execute-api.us-east-1.amazonaws.com/prod/quotes/AAPL

# Get exchange rate
curl -H "x-api-key: YOUR_API_KEY" https://your-api-id.execute-api.us-east-1.amazonaws.com/prod/exchange-rates/USD/EUR

# Get historical data
curl -H "x-api-key: YOUR_API_KEY" https://your-api-id.execute-api.us-east-1.amazonaws.com/prod/historical/MSFT
```

## Development

```bash
npm run build    # Compile TypeScript
npm run watch    # Watch mode
npm test         # Run tests
npx cdk synth    # Synthesize CloudFormation
npx cdk diff     # Preview changes
```
