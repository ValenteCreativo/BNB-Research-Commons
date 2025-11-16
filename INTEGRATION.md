# Frontend Integration Guide

Complete guide for integrating BNB Research Commons backend with your Next.js frontend.

## 🔌 Backend Setup

### 1. Install & Start Backend

```bash
cd bnb-research-commons
npm install
npm run dev
```

Backend runs on: `http://localhost:3001`

### 2. Verify Health

```bash
curl http://localhost:3001/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "BNB Research Commons API"
}
```

## 🌐 Frontend Integration

### Environment Variables

Create `.env.local` in your Next.js project:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_CONTRACT_ADDRESS=0x... # After deployment
```

### API Client Setup

Create `lib/api.ts`:

```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API request failed');
  }

  return response.json();
}
```

## 📊 Core Functions

### Treasury Operations

```typescript
// lib/treasury.ts
import { apiRequest } from './api';

export interface Contribution {
  contributor: string;
  amount: number;
  timestamp: number;
}

export interface Treasury {
  balance: number;
  contributionCount: number;
  recentContributions: Contribution[];
}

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
```

### Grant Management

```typescript
// lib/grants.ts
import { apiRequest } from './api';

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

export async function applyForGrant(data: {
  researcher: string;
  totalAmount: number;
  milestoneDescriptions: string[];
  milestoneAmounts: number[];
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
  return apiRequest(`/fund-grant/${id}`, { method: 'POST' });
}
```

### Milestone & Deliverables

```typescript
// lib/milestones.ts
import { apiRequest } from './api';

export interface VerificationResult {
  passed: boolean;
  score: number;
  feedback?: string;
}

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
}> {
  return apiRequest('/finalize-deliverable', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
```

### IP Registry

```typescript
// lib/ip.ts
import { apiRequest } from './api';

export interface IPRecord {
  hash: string;
  owner: string;
  timestamp: number;
  description?: string;
}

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
): Promise<{ registered: boolean; owner?: string; timestamp?: number }> {
  return apiRequest('/verify-ip', {
    method: 'POST',
    body: JSON.stringify({ hash }),
  });
}
```

## 🎨 React Components Examples

### Treasury Display

```typescript
// components/TreasuryCard.tsx
'use client';

import { useEffect, useState } from 'react';
import { getTreasury, type Treasury } from '@/lib/treasury';

export function TreasuryCard() {
  const [treasury, setTreasury] = useState<Treasury | null>(null);

  useEffect(() => {
    getTreasury().then(setTreasury);
  }, []);

  if (!treasury) return <div>Loading...</div>;

  return (
    <div className="p-6 bg-black border border-[#FEE900] rounded">
      <h2 className="text-2xl font-bold text-[#FEE900] mb-4">
        Treasury Balance
      </h2>
      <p className="text-4xl font-mono text-white">
        {treasury.balance.toLocaleString()} BNB
      </p>
      <p className="text-gray-400 mt-2">
        {treasury.contributionCount} contributions
      </p>
    </div>
  );
}
```

### Grant Application Form

```typescript
// components/GrantApplicationForm.tsx
'use client';

import { useState } from 'react';
import { applyForGrant } from '@/lib/grants';

export function GrantApplicationForm({ researcher }: { researcher: string }) {
  const [milestones, setMilestones] = useState([
    { description: '', amount: 0 }
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const totalAmount = milestones.reduce((sum, m) => sum + m.amount, 0);

    try {
      const result = await applyForGrant({
        researcher,
        totalAmount,
        milestoneDescriptions: milestones.map(m => m.description),
        milestoneAmounts: milestones.map(m => m.amount),
      });

      console.log('Grant created:', result.grantId);
    } catch (error) {
      console.error('Failed to apply:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {milestones.map((milestone, index) => (
        <div key={index} className="flex gap-4">
          <input
            type="text"
            placeholder="Milestone description"
            value={milestone.description}
            onChange={(e) => {
              const updated = [...milestones];
              updated[index].description = e.target.value;
              setMilestones(updated);
            }}
            className="flex-1 p-2 border border-[#FEE900] bg-black text-white"
          />
          <input
            type="number"
            placeholder="Amount"
            value={milestone.amount || ''}
            onChange={(e) => {
              const updated = [...milestones];
              updated[index].amount = parseInt(e.target.value) || 0;
              setMilestones(updated);
            }}
            className="w-32 p-2 border border-[#FEE900] bg-black text-white"
          />
        </div>
      ))}
      <button
        type="submit"
        className="px-6 py-2 bg-[#FEE900] text-black font-bold"
      >
        Submit Application
      </button>
    </form>
  );
}
```

### Deliverable Submission

```typescript
// components/DeliverableSubmission.tsx
'use client';

import { useState } from 'react';
import { finalizeDeliverable } from '@/lib/milestones';

interface Props {
  grantId: number;
  milestoneIndex: number;
}

export function DeliverableSubmission({ grantId, milestoneIndex }: Props) {
  const [deliverable, setDeliverable] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await finalizeDeliverable({
        grantId,
        milestoneIndex,
        deliverable,
      });
      setResult(response);
    } catch (error) {
      console.error('Submission failed:', error);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <textarea
        value={deliverable}
        onChange={(e) => setDeliverable(e.target.value)}
        placeholder="Enter your research deliverable..."
        className="w-full h-64 p-4 border border-[#FEE900] bg-black text-white font-mono"
      />

      <button
        onClick={handleSubmit}
        disabled={loading || !deliverable}
        className="px-6 py-2 bg-[#FEE900] text-black font-bold disabled:opacity-50"
      >
        {loading ? 'Verifying...' : 'Submit Deliverable'}
      </button>

      {result && (
        <div className="p-4 border border-[#FEE900] bg-black">
          {result.success ? (
            <>
              <p className="text-[#FEE900] font-bold">✓ Verified & Released</p>
              <p className="text-white mt-2">
                Quality Score: {(result.verification.score * 100).toFixed(1)}%
              </p>
              <p className="text-white">
                Funds Released: {result.released} BNB
              </p>
              <p className="text-gray-400 text-sm mt-2">
                IP Hash: {result.ipHash}
              </p>
            </>
          ) : (
            <p className="text-red-500">✗ Verification Failed</p>
          )}
        </div>
      )}
    </div>
  );
}
```

## 🔄 Complete User Flow

### 1. View Available Grants

```typescript
// app/grants/page.tsx
import { getAllGrants } from '@/lib/grants';

export default async function GrantsPage() {
  const { grants } = await getAllGrants();

  return (
    <div>
      {grants.map((grant) => (
        <div key={grant.id} className="p-4 border border-[#FEE900] mb-4">
          <h3>Grant #{grant.id}</h3>
          <p>Researcher: {grant.researcher}</p>
          <p>Total: {grant.totalAmount} BNB</p>
          <p>Status: {grant.isFunded ? 'Funded' : 'Pending'}</p>
        </div>
      ))}
    </div>
  );
}
```

### 2. Apply for Grant

```typescript
// app/apply/page.tsx
import { GrantApplicationForm } from '@/components/GrantApplicationForm';

export default function ApplyPage() {
  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-[#FEE900] mb-8">
        Apply for Research Grant
      </h1>
      <GrantApplicationForm researcher="0xYourAddress" />
    </div>
  );
}
```

### 3. Submit Deliverable

```typescript
// app/grant/[id]/milestone/[index]/page.tsx
import { DeliverableSubmission } from '@/components/DeliverableSubmission';

export default function MilestonePage({
  params,
}: {
  params: { id: string; index: string };
}) {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-[#FEE900] mb-8">
        Submit Milestone Deliverable
      </h1>
      <DeliverableSubmission
        grantId={parseInt(params.id)}
        milestoneIndex={parseInt(params.index)}
      />
    </div>
  );
}
```

## 🎯 Key Points

1. **API URL**: Always use environment variable for API endpoint
2. **Error Handling**: Wrap API calls in try/catch blocks
3. **Loading States**: Show loading indicators during API calls
4. **Type Safety**: Use TypeScript interfaces from backend
5. **Color Scheme**: Use `#FEE900` for primary accent color

## 🔒 Security

For production:

```typescript
// Add authentication headers
const response = await fetch(url, {
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  },
});
```

## 📱 Mobile Responsive

All examples use Tailwind CSS and are mobile-responsive by default.

## ✅ Testing Integration

```typescript
// __tests__/api.test.ts
import { getTreasury } from '@/lib/treasury';

test('fetches treasury data', async () => {
  const treasury = await getTreasury();
  expect(treasury).toHaveProperty('balance');
  expect(treasury.balance).toBeGreaterThanOrEqual(0);
});
```

---

**Integration Complete!**

Your Next.js frontend is now connected to BNB Research Commons backend.
