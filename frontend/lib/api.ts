// API client for BNB Research Commons backend

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      error: `HTTP ${response.status}: ${response.statusText}`,
    }));
    throw new Error(error.error || 'API request failed');
  }

  return response.json();
}

// Types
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
  title?: string;
  abstract?: string;
  region?: string;
  track?: string;
  impactSummary?: string;
  regionalFocus?: string;
  communityImpact?: string;
  opportunityTags?: string[];
}

export interface Treasury {
  balance: number;
  contributionCount: number;
  recentContributions: Contribution[];
}

export interface Contribution {
  contributor: string;
  amount: number;
  timestamp: number;
}

export interface VerificationResult {
  passed: boolean;
  score: number;
  feedback?: string;
}

export interface IPRecord {
  hash: string;
  owner: string;
  timestamp: number;
  description?: string;
}

// Treasury operations
export async function getTreasury(): Promise<Treasury> {
  return apiRequest('/treasury');
}

export async function contribute(
  contributor: string,
  amount: number
): Promise<{ success: boolean; newBalance: number }> {
  return apiRequest('/contribute', {
    method: 'POST',
    body: JSON.stringify({ contributor, amount }),
  });
}

// Grant operations
export async function applyForGrant(data: {
  researcher: string;
  totalAmount: number;
  milestoneDescriptions: string[];
  milestoneAmounts: number[];
  title?: string;
  abstract?: string;
  region?: string;
}): Promise<{ success: boolean; grantId: number; grant: Grant }> {
  return apiRequest('/apply-grant', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getGrant(id: number): Promise<Grant> {
  return apiRequest(`/grant/${id}`);
}

export async function getAllGrants(): Promise<{ grants: Grant[]; count: number }> {
  return apiRequest('/grants');
}

export async function fundGrant(id: number): Promise<{ success: boolean; grant: Grant }> {
  return apiRequest(`/fund-grant/${id}`, {
    method: 'POST',
  });
}

// Milestone operations
export async function verifyMilestone(data: {
  grantId: number;
  milestoneIndex: number;
  deliverable: string;
}): Promise<{
  success: boolean;
  verification: VerificationResult;
  hash: string;
}> {
  return apiRequest('/verify-milestone', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function releaseMilestone(data: {
  grantId: number;
  milestoneIndex: number;
  deliverableHash?: string;
}): Promise<{
  success: boolean;
  grant: Grant;
  released: number;
}> {
  return apiRequest('/release-milestone', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function finalizeDeliverable(data: {
  grantId: number;
  milestoneIndex: number;
  deliverable: string;
}): Promise<{
  success: boolean;
  verification: VerificationResult;
  ipHash: string;
  released: number;
  totalReleased: number;
  grant: Grant;
}> {
  return apiRequest('/finalize-deliverable', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// IP Registry operations
export async function registerIP(
  content: string,
  owner: string,
  description?: string
): Promise<{ success: boolean; hash: string; timestamp: number }> {
  return apiRequest('/register-ip', {
    method: 'POST',
    body: JSON.stringify({ content, owner, description }),
  });
}

export async function verifyIP(
  hash: string
): Promise<{ registered: boolean; owner?: string; timestamp?: number; description?: string }> {
  return apiRequest('/verify-ip', {
    method: 'POST',
    body: JSON.stringify({ hash }),
  });
}

export async function getIPRecord(hash: string): Promise<IPRecord> {
  return apiRequest(`/ip/${hash}`);
}
