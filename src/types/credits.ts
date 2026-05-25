export interface CreditAccount {
  userId: string;
  plan: CreditPlan;
  creditsTotal: number;
  creditsUsed: number;
  creditsRemaining: number;
  resetDate: string;
  createdAt: string;
}

export interface CreditTransaction {
  userId: string;
  transactionId: string;
  type: 'debit' | 'credit' | 'reset';
  amount: number;
  model: string;
  description: string;
  timestamp: string;
}

export enum CreditPlan {
  FREE = 'FREE',
  STARTER = 'STARTER',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE',
}

export const PLAN_LIMITS: Record<CreditPlan, { credits: number; pricePerMonth: number; rateLimit: number }> = {
  [CreditPlan.FREE]: { credits: 10000, pricePerMonth: 0, rateLimit: 1 },
  [CreditPlan.STARTER]: { credits: 100000, pricePerMonth: 19, rateLimit: 5 },
  [CreditPlan.PRO]: { credits: 1000000, pricePerMonth: 49, rateLimit: 20 },
  [CreditPlan.ENTERPRISE]: { credits: -1, pricePerMonth: 199, rateLimit: 100 }, // -1 = unlimited
};

// Token cost per model
export const MODEL_COSTS: Record<string, { inputPer1K: number; outputPer1K: number }> = {
  'claude-haiku': { inputPer1K: 1, outputPer1K: 2 },
  'claude-sonnet': { inputPer1K: 3, outputPer1K: 15 },
  'claude-opus': { inputPer1K: 15, outputPer1K: 75 },
  'titan-lite': { inputPer1K: 1, outputPer1K: 1 },
  'titan-express': { inputPer1K: 2, outputPer1K: 4 },
};
