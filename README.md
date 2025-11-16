# BNB Research Commons

**Autonomous Research Funding System**

Funded by a treasury.
Verified by AI.
Released by smart contracts.
Owned by researchers.
Open for the world.

## 🎯 Core Mechanics

### 1. IP Registry
Upload deliverable → SHA-256 hash → on-chain timestamp → proof of authorship

### 2. Autonomous Grants
Single treasury pool → researcher applications → autonomous AI verification → milestone-based funding

### 3. Milestone Release
Deliverable submission → AI verification → smart contract release → funds to researcher

## 🛠️ Tech Stack

- **Backend**: Node.js + TypeScript + Express
- **Smart Contracts**: Solidity 0.8.20
- **Blockchain**: BNB Smart Chain
- **AI Verification**: Mock system (ready for integration)

## 📁 Project Structure

```
bnb-research-commons/
├── contracts/
│   └── ResearchGrants.sol       # Compact smart contract
├── src/
│   ├── routes/
│   │   ├── ip.ts                # IP registry endpoints
│   │   ├── grants.ts            # Grant management
│   │   ├── treasury.ts          # Treasury operations
│   │   └── milestones.ts        # Milestone verification
│   ├── services/
│   │   ├── ai.ts                # Mock AI verification
│   │   └── storage.ts           # In-memory database
│   ├── types/
│   │   └── index.ts             # TypeScript types
│   ├── utils/
│   │   └── hash.ts              # SHA-256 utilities
│   └── index.ts                 # Express server
├── scripts/
│   └── deploy.ts                # Contract deployment
├── examples/
│   ├── api-requests.http        # API examples
│   └── mock-data.ts             # Test data
└── README.md
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your settings
```

### 3. Start Backend

```bash
npm run dev
```

Server runs on `http://localhost:3001`

### 4. Deploy Smart Contract (Optional)

```bash
npm run contract:compile
npm run contract:deploy
```

## 📡 API Endpoints

### Treasury

```http
POST /api/contribute
GET  /api/treasury
GET  /api/treasury/contributions
```

### Grants

```http
POST /api/apply-grant
GET  /api/grant/:id
GET  /api/grants
POST /api/fund-grant/:id
```

### Milestones

```http
POST /api/verify-milestone
POST /api/release-milestone
POST /api/finalize-deliverable
GET  /api/grant/:id/milestones
```

### IP Registry

```http
POST /api/register-ip
POST /api/verify-ip
GET  /api/ip/:hash
```

## 🔄 Complete Workflow

### 1. Add Treasury Funds

```bash
curl -X POST http://localhost:3001/api/contribute \
  -H "Content-Type: application/json" \
  -d '{
    "contributor": "0x742d35Cc...",
    "amount": 50000
  }'
```

### 2. Apply for Grant

```bash
curl -X POST http://localhost:3001/api/apply-grant \
  -H "Content-Type: application/json" \
  -d '{
    "researcher": "0x5aAeb605...",
    "totalAmount": 10000,
    "milestoneDescriptions": [
      "Literature review",
      "Data analysis",
      "Final report"
    ],
    "milestoneAmounts": [3000, 4000, 3000]
  }'
```

### 3. Fund Grant

```bash
curl -X POST http://localhost:3001/api/fund-grant/0
```

### 4. Submit & Verify Deliverable

```bash
curl -X POST http://localhost:3001/api/finalize-deliverable \
  -H "Content-Type: application/json" \
  -d '{
    "grantId": 0,
    "milestoneIndex": 0,
    "deliverable": "Complete research report with findings..."
  }'
```

Response includes:
- ✅ AI verification result
- 🔐 IP hash registration
- 💰 Funds released to researcher

## 🔐 Smart Contract Functions

### Grant Management

```solidity
function applyGrant(
    uint256 totalAmount,
    string[] memory milestoneDescriptions,
    uint256[] memory milestoneAmounts
) external returns (uint256 grantId)

function fundGrant(uint256 grantId) external

function releaseMilestone(uint256 grantId, uint256 milestoneIndex) external
```

### IP Registry

```solidity
function recordIP(bytes32 contentHash) external

function verifyIP(bytes32 contentHash) external view
    returns (bool registered, uint256 timestamp)
```

### Treasury

```solidity
function contribute() external payable

receive() external payable
```

## 🤖 AI Verification

Mock AI service evaluates:
- Word count (>50, >200)
- Content structure
- Quality score (0.0 - 1.0)

**Passing threshold**: Score ≥ 0.7

**Production Integration**: Replace `src/services/ai.ts` with real AI service (OpenAI, custom model, etc.)

## 🎨 Design System

**Primary Color**: `#FEE900` (BNB Yellow)
**Style**: Research-grade, bold, data-first
**Typography**: Monospace for technical content

## 📊 Example Responses

### Grant Application Success

```json
{
  "success": true,
  "grantId": 0,
  "grant": {
    "id": 0,
    "researcher": "0x5aAeb605...",
    "totalAmount": 10000,
    "releasedAmount": 0,
    "milestones": [
      {
        "description": "Literature review",
        "completed": false,
        "amount": 3000
      }
    ],
    "isFunded": false,
    "createdAt": 1700000000000
  },
  "message": "Grant application submitted"
}
```

### Milestone Verification

```json
{
  "success": true,
  "verification": {
    "passed": true,
    "score": 0.92,
    "feedback": "Deliverable meets quality standards"
  },
  "ipHash": "0x7d8a...",
  "grant": { /* updated grant */ },
  "released": 3000,
  "totalReleased": 3000,
  "message": "Deliverable verified, IP registered, and funds released"
}
```

## 🔗 Frontend Integration

### 1. Connect to Backend

```typescript
const API_URL = 'http://localhost:3001/api';

async function applyForGrant(data: GrantApplication) {
  const response = await fetch(`${API_URL}/apply-grant`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}
```

### 2. Submit Deliverable

```typescript
async function submitDeliverable(grantId: number, milestoneIndex: number, content: string) {
  const response = await fetch(`${API_URL}/finalize-deliverable`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grantId,
      milestoneIndex,
      deliverable: content
    })
  });
  return response.json();
}
```

### 3. Connect Smart Contract (Optional)

```typescript
import { ethers } from 'ethers';
import ResearchGrantsABI from './abi/ResearchGrants.json';

const provider = new ethers.JsonRpcProvider('https://bsc-testnet.public.blastapi.io');
const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS,
  ResearchGrantsABI,
  provider
);

// Read grant data
const grant = await contract.getGrant(0);
```

## 📝 Development

### Run Tests

```bash
npm test
```

### Compile Contracts

```bash
npx hardhat compile
```

### Deploy to BSC Testnet

```bash
npx hardhat run scripts/deploy.ts --network bsc_testnet
```

## 🛡️ Security Notes

- Never commit `.env` file
- Rotate private keys regularly
- Audit smart contracts before mainnet
- Implement rate limiting for production
- Add authentication for sensitive endpoints

## 🎯 Autonomous Principles

- **No DAOs** - Fully autonomous
- **No Committees** - AI verification
- **No Votes** - Contract execution
- **Simple** - Clean, readable code
- **Community Impact** - Built to highlight LATAM migration, remittance, and safety priorities

## 📄 License

MIT

## 🤝 Contributing

This is an autonomous system. Keep it simple:
- Short functions
- Clean variables
- No unnecessary features
- Test everything

---

**Built for researchers, by researchers**
**Powered by BNB Chain**
