# 🚀 Quick Start Guide

Get BNB Research Commons running in **5 minutes**.

## Step 1: Install (30 seconds)

```bash
npm install
```

## Step 2: Configure (30 seconds)

```bash
cp .env.example .env
```

That's it! Default config works locally.

## Step 3: Start Backend (10 seconds)

```bash
npm run dev
```

✅ Server running on `http://localhost:3001`

## Step 4: Test API (1 minute)

Open `examples/api-requests.http` in VS Code (with REST Client extension).

Or use curl:

### Add Treasury Funds

```bash
curl -X POST http://localhost:3001/api/contribute \
  -H "Content-Type: application/json" \
  -d '{"contributor":"0x123","amount":50000}'
```

### Apply for Grant

```bash
curl -X POST http://localhost:3001/api/apply-grant \
  -H "Content-Type: application/json" \
  -d '{
    "researcher":"0xABC",
    "totalAmount":10000,
    "milestoneDescriptions":["Research","Development","Delivery"],
    "milestoneAmounts":[3000,4000,3000]
  }'
```

### Fund Grant

```bash
curl -X POST http://localhost:3001/api/fund-grant/0
```

### Submit Deliverable

```bash
curl -X POST http://localhost:3001/api/finalize-deliverable \
  -H "Content-Type: application/json" \
  -d '{
    "grantId":0,
    "milestoneIndex":0,
    "deliverable":"Comprehensive research report with detailed findings and analysis spanning multiple areas of investigation with thorough documentation and evidence-based conclusions that meet high quality standards for academic research."
  }'
```

Response:
```json
{
  "success": true,
  "verification": {
    "passed": true,
    "score": 0.92
  },
  "ipHash": "0x7d8a...",
  "released": 3000
}
```

## Step 5: Connect Frontend (3 minutes)

In your Next.js project:

```typescript
// lib/api.ts
const API_URL = 'http://localhost:3001/api';

export async function getTreasury() {
  const res = await fetch(`${API_URL}/treasury`);
  return res.json();
}
```

Done! Your frontend is connected.

## 🎯 What You Just Built

- ✅ Autonomous grant system
- ✅ AI verification (mock)
- ✅ IP registry with SHA-256
- ✅ Milestone-based funding
- ✅ Treasury management

## 📁 Key Files

```
contracts/ResearchGrants.sol    → Smart contract
src/routes/                     → API endpoints
examples/api-requests.http      → Test examples
```

## 🔗 API Endpoints

```
POST /api/contribute           → Add funds
POST /api/apply-grant          → Apply
POST /api/fund-grant/:id       → Fund
POST /api/finalize-deliverable → Submit & release
GET  /api/treasury             → Check balance
GET  /api/grants               → View grants
```

## 🎨 Color Accent

Use `#FEE900` for BNB yellow in your frontend.

## 🛠️ Optional: Deploy Contract

```bash
npm run contract:compile
npm run contract:deploy
```

## 📚 Full Documentation

- [README.md](README.md) - Complete overview
- [INTEGRATION.md](INTEGRATION.md) - Frontend integration
- [DEPLOYMENT.md](DEPLOYMENT.md) - Production deployment

## 🤝 Need Help?

Check `examples/api-requests.http` for all API examples.

---

**You're ready to build!** 🚀
