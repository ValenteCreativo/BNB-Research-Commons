// Core types for BNB Research Commons

export interface Milestone {
  description: string;
  completed: boolean;
  amount: number;
}

export interface Grant {
  id: number;
  researcher: string;
  totalAmount: number;
  releasedAmount: number;
  milestones: Milestone[];
  isFunded: boolean;
  createdAt: number;
}

export interface IPRecord {
  hash: string;
  owner: string;
  timestamp: number;
  description?: string;
}

export interface Treasury {
  balance: number;
  contributions: Contribution[];
}

export interface Contribution {
  contributor: string;
  amount: number;
  timestamp: number;
}

export interface AIVerificationResult {
  passed: boolean;
  score: number;
  feedback?: string;
}

export interface GrantApplication {
  researcher: string;
  totalAmount: number;
  milestoneDescriptions: string[];
  milestoneAmounts: number[];
}
