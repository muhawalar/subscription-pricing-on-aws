import * as cdk from 'aws-cdk-lib';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as elasticache from 'aws-cdk-lib/aws-elasticache';
import * as logs from 'aws-cdk-lib/aws-logs';
import * as ssm from 'aws-cdk-lib/aws-ssm';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import * as path from 'path';

export class FinancialApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // VPC for ElastiCache Serverless
    const vpc = new ec2.Vpc(this, 'ApiVpc', {
      availabilityZones: [`${this.region}a`, `${this.region}b`],
      natGateways: 1,
    });

    // Security group for Redis
    const redisSg = new ec2.SecurityGroup(this, 'RedisSg', {
      vpc,
      description: 'Security group for ElastiCache Redis Serverless',
    });

    // Security group for Lambda
    const lambdaSg = new ec2.SecurityGroup(this, 'LambdaSg', {
      vpc,
      description: 'Security group for Lambda functions',
    });

    redisSg.addIngressRule(lambdaSg, ec2.Port.tcp(6379), 'Allow Lambda to Redis');

    // ElastiCache Redis Serverless
    const redisServerless = new elasticache.CfnServerlessCache(this, 'RedisServerless', {
      serverlessCacheName: 'financial-api-cache',
      engine: 'redis',
      majorEngineVersion: '7',
      cacheUsageLimits: {
        dataStorage: { maximum: 1, unit: 'GB' },
        ecpuPerSecond: { maximum: 1000 },
      },
      subnetIds: vpc.privateSubnets.map(s => s.subnetId),
      securityGroupIds: [redisSg.securityGroupId],
    });

    // DynamoDB table for historical data cache
    const historicalTable = new dynamodb.Table(this, 'HistoricalDataTable', {
      partitionKey: { name: 'symbol', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'date', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // DynamoDB table for subscribers
    const subscribersTable = new dynamodb.Table(this, 'SubscribersTable', {
      partitionKey: { name: 'apiKey', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // SSM Parameter for Alpha Vantage API Key
    const alphaVantageKeyParam = ssm.StringParameter.fromSecureStringParameterAttributes(this, 'AlphaVantageKey', {
      parameterName: '/financial-api/alpha-vantage-key',
    });

    // Shared Lambda environment
    const lambdaEnv = {
      REDIS_HOST: redisServerless.attrEndpointAddress,
      REDIS_PORT: redisServerless.attrEndpointPort,
      HISTORICAL_TABLE: historicalTable.tableName,
      SUBSCRIBERS_TABLE: subscribersTable.tableName,
      ALPHA_VANTAGE_KEY_PARAM: '/financial-api/alpha-vantage-key',
    };

    const srcPath = path.join(__dirname, '..', '..', 'src');

    // Lambda functions
    const quotesHandler = new NodejsFunction(this, 'QuotesHandler', {
      entry: path.join(srcPath, 'handlers', 'quotes.handler.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_20_X,
      timeout: cdk.Duration.seconds(10),
      memorySize: 256,
      vpc,
      securityGroups: [lambdaSg],
      environment: lambdaEnv,
      logRetention: logs.RetentionDays.ONE_WEEK,
      tracing: lambda.Tracing.ACTIVE,
    });

    const exchangeRatesHandler = new NodejsFunction(this, 'ExchangeRatesHandler', {
      entry: path.join(srcPath, 'handlers', 'exchange-rates.handler.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_20_X,
      timeout: cdk.Duration.seconds(10),
      memorySize: 256,
      vpc,
      securityGroups: [lambdaSg],
      environment: lambdaEnv,
      logRetention: logs.RetentionDays.ONE_WEEK,
      tracing: lambda.Tracing.ACTIVE,
    });

    const historicalHandler = new NodejsFunction(this, 'HistoricalHandler', {
      entry: path.join(srcPath, 'handlers', 'historical.handler.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_20_X,
      timeout: cdk.Duration.seconds(15),
      memorySize: 256,
      vpc,
      securityGroups: [lambdaSg],
      environment: lambdaEnv,
      logRetention: logs.RetentionDays.ONE_WEEK,
      tracing: lambda.Tracing.ACTIVE,
    });

    // Grant DynamoDB access
    historicalTable.grantReadWriteData(quotesHandler);
    historicalTable.grantReadWriteData(historicalHandler);
    subscribersTable.grantReadData(quotesHandler);
    subscribersTable.grantReadData(exchangeRatesHandler);
    subscribersTable.grantReadData(historicalHandler);

    // Grant SSM access for Alpha Vantage key
    const ssmPolicy = new iam.PolicyStatement({
      actions: ['ssm:GetParameter'],
      resources: [alphaVantageKeyParam.parameterArn],
    });
    quotesHandler.addToRolePolicy(ssmPolicy);
    exchangeRatesHandler.addToRolePolicy(ssmPolicy);
    historicalHandler.addToRolePolicy(ssmPolicy);

    // API Gateway REST API
    const api = new apigateway.RestApi(this, 'FinancialDataApi', {
      restApiName: 'Financial Data API',
      description: 'Subscription-based Financial Data API',
      deployOptions: {
        stageName: 'prod',
        tracingEnabled: true,
        metricsEnabled: true,
      },
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
      },
    });

    // API Resources
    const quotes = api.root.addResource('quotes');
    const quotesSymbol = quotes.addResource('{symbol}');
    quotesSymbol.addMethod('GET', new apigateway.LambdaIntegration(quotesHandler), {
      apiKeyRequired: true,
    });

    const exchangeRates = api.root.addResource('exchange-rates');
    const exchangeBase = exchangeRates.addResource('{base}');
    const exchangeTarget = exchangeBase.addResource('{target}');
    exchangeTarget.addMethod('GET', new apigateway.LambdaIntegration(exchangeRatesHandler), {
      apiKeyRequired: true,
    });

    const historical = api.root.addResource('historical');
    const historicalSymbol = historical.addResource('{symbol}');
    historicalSymbol.addMethod('GET', new apigateway.LambdaIntegration(historicalHandler), {
      apiKeyRequired: true,
    });

    // Usage Plans (Subscription Tiers)
    const freePlan = api.addUsagePlan('FreePlan', {
      name: 'Free',
      description: 'Free tier - 100 requests/day',
      throttle: { rateLimit: 1, burstLimit: 5 },
      quota: { limit: 100, period: apigateway.Period.DAY },
    });
    freePlan.addApiStage({ stage: api.deploymentStage });

    const basicPlan = api.addUsagePlan('BasicPlan', {
      name: 'Basic',
      description: 'Basic tier - 5,000 requests/day',
      throttle: { rateLimit: 5, burstLimit: 20 },
      quota: { limit: 5000, period: apigateway.Period.DAY },
    });
    basicPlan.addApiStage({ stage: api.deploymentStage });

    const proPlan = api.addUsagePlan('ProPlan', {
      name: 'Pro',
      description: 'Pro tier - 50,000 requests/day',
      throttle: { rateLimit: 20, burstLimit: 50 },
      quota: { limit: 50000, period: apigateway.Period.DAY },
    });
    proPlan.addApiStage({ stage: api.deploymentStage });

    // Sample API Keys (one per tier for demo)
    const freeKey = api.addApiKey('FreeApiKey', { apiKeyName: 'free-tier-demo-key' });
    const basicKey = api.addApiKey('BasicApiKey', { apiKeyName: 'basic-tier-demo-key' });
    const proKey = api.addApiKey('ProApiKey', { apiKeyName: 'pro-tier-demo-key' });

    freePlan.addApiKey(freeKey);
    basicPlan.addApiKey(basicKey);
    proPlan.addApiKey(proKey);

    // ==========================================
    // Credit-Based Metering System (AI/LLM)
    // ==========================================

    // DynamoDB table for credit accounts
    const creditsTable = new dynamodb.Table(this, 'CreditsTable', {
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // DynamoDB table for credit transactions
    const transactionsTable = new dynamodb.Table(this, 'TransactionsTable', {
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'transactionId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    const creditsEnv = {
      CREDITS_TABLE: creditsTable.tableName,
      TRANSACTIONS_TABLE: transactionsTable.tableName,
    };

    // AI Completion handler (credit-metered)
    const completionHandler = new NodejsFunction(this, 'CompletionHandler', {
      entry: path.join(srcPath, 'handlers', 'credits', 'completion.handler.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_20_X,
      timeout: cdk.Duration.seconds(30),
      memorySize: 512,
      environment: creditsEnv,
      logRetention: logs.RetentionDays.ONE_WEEK,
      tracing: lambda.Tracing.ACTIVE,
    });

    // Credit balance handler
    const balanceHandler = new NodejsFunction(this, 'BalanceHandler', {
      entry: path.join(srcPath, 'handlers', 'credits', 'balance.handler.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_20_X,
      timeout: cdk.Duration.seconds(10),
      memorySize: 256,
      environment: creditsEnv,
      logRetention: logs.RetentionDays.ONE_WEEK,
      tracing: lambda.Tracing.ACTIVE,
    });

    // Grant DynamoDB access to credit handlers
    creditsTable.grantReadWriteData(completionHandler);
    creditsTable.grantReadWriteData(balanceHandler);
    transactionsTable.grantReadWriteData(completionHandler);
    transactionsTable.grantReadData(balanceHandler);

    // Credit API endpoints
    const ai = api.root.addResource('ai');
    const completions = ai.addResource('completions');
    completions.addMethod('POST', new apigateway.LambdaIntegration(completionHandler), {
      apiKeyRequired: true,
    });

    const credits = api.root.addResource('credits');
    const balance = credits.addResource('balance');
    balance.addMethod('GET', new apigateway.LambdaIntegration(balanceHandler), {
      apiKeyRequired: true,
    });

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', { value: api.url });
    new cdk.CfnOutput(this, 'FreeApiKeyId', { value: freeKey.keyId });
    new cdk.CfnOutput(this, 'BasicApiKeyId', { value: basicKey.keyId });
    new cdk.CfnOutput(this, 'ProApiKeyId', { value: proKey.keyId });
  }
}
