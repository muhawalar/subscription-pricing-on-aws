#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { FinancialApiStack } from './lib/financial-api.stack';

const app = new cdk.App();

new FinancialApiStack(app, 'FinancialDataApiStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'ap-southeast-3',
  },
});
