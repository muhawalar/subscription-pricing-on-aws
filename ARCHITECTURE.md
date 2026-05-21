# FinanceTrack — Architecture Diagram

## Full Application Flow

```mermaid
flowchart TB
    subgraph Users["👤 Users"]
        Browser["Browser / Mobile"]
    end

    subgraph FE["Frontend — AWS Amplify Hosting"]
        Amplify["AWS Amplify\n(Next.js 14)"]
        subgraph Pages["Pages"]
            Home["/ Home"]
            Markets["/ Markets"]
            Dashboard["/ Dashboard"]
            Pricing["/ Pricing"]
            Auth["/ Auth"]
        end
    end

    subgraph Auth_Service["Authentication"]
        Cognito["Amazon Cognito\n(User Pool)"]
    end

    subgraph BE["Backend — ap-southeast-3"]

        subgraph API["API Layer"]
            APIGW["API Gateway REST API\n(Usage Plans + API Keys)"]
            subgraph Plans["Subscription Tiers"]
                Free["Free\n1 req/s · 100/day"]
                Basic["Basic\n5 req/s · 5K/day"]
                Pro["Pro\n20 req/s · 50K/day"]
            end
        end

        subgraph Compute["Compute Layer"]
            L1["Lambda\nQuotes Handler\n256MB · 10s"]
            L2["Lambda\nExchange Rates Handler\n256MB · 10s"]
            L3["Lambda\nHistorical Handler\n256MB · 15s"]
        end

        subgraph Storage["Storage Layer"]
            subgraph VPC["VPC (Private Subnet)"]
                Redis["ElastiCache\nRedis Serverless\nMax 1GB · 1000 ECPU"]
            end
            DDB1["DynamoDB\nHistorical Data Table\n(symbol + date)"]
            DDB2["DynamoDB\nSubscribers Table\n(apiKey)"]
        end

        subgraph Config["Config & Security"]
            SSM["SSM Parameter Store\nAlpha Vantage Key\n(SecureString)"]
            CW["CloudWatch\nLogs + Metrics"]
            XRay["AWS X-Ray\nTracing"]
        end
    end

    subgraph External["External"]
        AV["Alpha Vantage API\n(Financial Data)"]
    end

    %% User to FE
    Browser -->|"HTTPS"| Amplify
    Amplify --> Pages

    %% FE to Auth
    Auth -->|"Sign Up / Sign In"| Cognito

    %% FE to BE
    Markets -->|"x-api-key header"| APIGW
    Dashboard -->|"x-api-key header"| APIGW

    %% API GW to Lambda
    APIGW --> Free & Basic & Pro
    Free --> L1 & L2 & L3
    Basic --> L1 & L2 & L3
    Pro --> L1 & L2 & L3

    %% Lambda to Cache
    L1 & L2 & L3 -->|"Cache hit?\nTTL: 60s-3600s"| Redis

    %% Lambda to External (cache miss)
    L1 & L2 & L3 -->|"Cache miss"| AV

    %% Lambda to DynamoDB
    L1 & L3 --> DDB1
    L1 & L2 & L3 -->|"Read subscriber"| DDB2

    %% Lambda to SSM
    L1 & L2 & L3 -->|"Get API Key\n(cached in memory)"| SSM

    %% Observability
    L1 & L2 & L3 --> CW
    L1 & L2 & L3 --> XRay

    %% Styling
    classDef aws fill:#FF9900,stroke:#FF9900,color:#000,rx:8
    classDef lambda fill:#FF9900,stroke:#e07b00,color:#000
    classDef frontend fill:#6366f1,stroke:#4f46e5,color:#fff
    classDef external fill:#10b981,stroke:#059669,color:#fff
    classDef user fill:#8b5cf6,stroke:#7c3aed,color:#fff

    class APIGW,Redis,DDB1,DDB2,SSM,CW,XRay,Cognito aws
    class L1,L2,L3 lambda
    class Amplify,Home,Markets,Dashboard,Pricing,Auth frontend
    class AV external
    class Browser user
```

## Request Flow (Step by Step)

```mermaid
sequenceDiagram
    actor User
    participant Amplify as Amplify (Next.js)
    participant Cognito as Cognito
    participant APIGW as API Gateway
    participant Lambda as Lambda
    participant Redis as Redis Serverless
    participant AV as Alpha Vantage
    participant DDB as DynamoDB

    User->>Amplify: Visit /markets/stocks/AAPL

    alt Not logged in
        Amplify->>Cognito: Redirect to sign in
        Cognito-->>Amplify: JWT Token + API Key
    end

    Amplify->>APIGW: GET /quotes/AAPL\nx-api-key: {key}
    APIGW->>APIGW: Validate API Key\nCheck usage plan quota
    APIGW->>Lambda: Invoke QuotesHandler

    Lambda->>Redis: GET quote:AAPL
    alt Cache Hit (TTL 60s)
        Redis-->>Lambda: Cached quote data
    else Cache Miss
        Lambda->>AV: GET /query?function=GLOBAL_QUOTE&symbol=AAPL
        AV-->>Lambda: Raw quote data
        Lambda->>Redis: SET quote:AAPL (TTL 60s)
        Lambda->>DDB: Store in HistoricalDataTable
    end

    Lambda-->>APIGW: { success: true, data: {...} }
    APIGW-->>Amplify: 200 OK
    Amplify-->>User: Render stock price card
```

## Cost Flow by Tier

```mermaid
flowchart LR
    subgraph Revenue["💰 Monthly Revenue"]
        R1["Free · $0"]
        R2["Basic · $9/user"]
        R3["Pro · $29/user"]
    end

    subgraph Cost["☁️ AWS Cost/User"]
        C1["Free · ~$0.02"]
        C2["Basic · ~$0.69"]
        C3["Pro · ~$6.85"]
    end

    subgraph Fixed["🔧 Fixed Cost"]
        F1["NAT Gateway · ~$35/mo"]
        F2["SSM + Logs + X-Ray · ~$1/mo"]
    end

    R1 -.->|margin ~$0| C1
    R2 -.->|margin ~$8.31| C2
    R3 -.->|margin ~$22.15| C3
```
