# Deployment Guide

Complete guide for deploying BNB Research Commons to production.

## 📋 Prerequisites

- Node.js 18+
- BNB Smart Chain wallet with BNB for gas
- BSCScan API key (for verification)

## 🚀 Backend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Configure vercel.json**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "dist/index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "dist/index.js"
    }
  ]
}
```

3. **Build and Deploy**
```bash
npm run build
vercel --prod
```

4. **Set Environment Variables**
```bash
vercel env add FRONTEND_URL
vercel env add BSC_TESTNET_RPC
vercel env add CONTRACT_ADDRESS
```

### Option 2: Railway

1. **Create railway.json**
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

2. **Deploy**
```bash
railway login
railway link
railway up
```

### Option 3: DigitalOcean App Platform

1. **Create app.yaml**
```yaml
name: bnb-research-commons
services:
- name: api
  github:
    repo: your-username/bnb-research-commons
    branch: main
  build_command: npm run build
  run_command: npm start
  http_port: 3001
  envs:
  - key: NODE_ENV
    value: production
```

2. **Deploy**
```bash
doctl apps create --spec app.yaml
```

## 📜 Smart Contract Deployment

### 1. Setup Hardhat

```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

### 2. Configure Network

Edit `hardhat.config.ts`:

```typescript
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.20",
  networks: {
    bsc_testnet: {
      url: "https://data-seed-prebsc-1-s1.binance.org:8545",
      chainId: 97,
      accounts: [process.env.PRIVATE_KEY!]
    },
    bsc_mainnet: {
      url: "https://bsc-dataseed.binance.org",
      chainId: 56,
      accounts: [process.env.PRIVATE_KEY!]
    }
  },
  etherscan: {
    apiKey: process.env.BSCSCAN_API_KEY
  }
};

export default config;
```

### 3. Deploy to Testnet

```bash
npx hardhat compile
npx hardhat run scripts/deploy.ts --network bsc_testnet
```

**Save the contract address!**

### 4. Verify Contract

```bash
npx hardhat verify --network bsc_testnet DEPLOYED_CONTRACT_ADDRESS
```

### 5. Deploy to Mainnet

```bash
npx hardhat run scripts/deploy.ts --network bsc_mainnet
npx hardhat verify --network bsc_mainnet DEPLOYED_CONTRACT_ADDRESS
```

## 🔐 Environment Variables

### Backend (.env)

```bash
# Server
PORT=3001
NODE_ENV=production

# Network
BSC_TESTNET_RPC=https://data-seed-prebsc-1-s1.binance.org:8545
BSC_MAINNET_RPC=https://bsc-dataseed.binance.org
PRIVATE_KEY=your_private_key_here

# Contract
CONTRACT_ADDRESS=0x...

# Frontend
FRONTEND_URL=https://your-frontend.vercel.app

# Optional: Database (for production)
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
```

### Frontend (.env.local)

```bash
NEXT_PUBLIC_API_URL=https://your-api.vercel.app/api
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_CHAIN_ID=56
NEXT_PUBLIC_RPC_URL=https://bsc-dataseed.binance.org
```

## 📊 Production Database Setup

For production, replace in-memory storage with PostgreSQL:

### 1. Install Dependencies

```bash
npm install pg @types/pg
```

### 2. Create Database Schema

```sql
CREATE TABLE grants (
  id SERIAL PRIMARY KEY,
  researcher VARCHAR(42) NOT NULL,
  total_amount BIGINT NOT NULL,
  released_amount BIGINT DEFAULT 0,
  is_funded BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE milestones (
  id SERIAL PRIMARY KEY,
  grant_id INTEGER REFERENCES grants(id),
  description TEXT NOT NULL,
  completed BOOLEAN DEFAULT false,
  amount BIGINT NOT NULL,
  milestone_index INTEGER NOT NULL
);

CREATE TABLE ip_records (
  hash VARCHAR(66) PRIMARY KEY,
  owner VARCHAR(42) NOT NULL,
  timestamp BIGINT NOT NULL,
  description TEXT
);

CREATE TABLE contributions (
  id SERIAL PRIMARY KEY,
  contributor VARCHAR(42) NOT NULL,
  amount BIGINT NOT NULL,
  timestamp BIGINT NOT NULL
);
```

### 3. Update Storage Service

```typescript
// src/services/storage.ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export class StorageService {
  async createGrant(grant: Omit<Grant, 'id' | 'createdAt'>): Promise<Grant> {
    const result = await pool.query(
      'INSERT INTO grants (researcher, total_amount, is_funded) VALUES ($1, $2, $3) RETURNING *',
      [grant.researcher, grant.totalAmount, grant.isFunded]
    );
    return result.rows[0];
  }
  // ... implement other methods
}
```

## 🔄 CI/CD Pipeline

### GitHub Actions (.github/workflows/deploy.yml)

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📈 Monitoring & Logging

### 1. Add Logging

```bash
npm install winston
```

```typescript
// src/utils/logger.ts
import winston from 'winston';

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}
```

### 2. Add Monitoring

```bash
npm install @sentry/node
```

```typescript
// src/index.ts
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

## 🛡️ Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Set up CORS properly
- [ ] Add rate limiting
- [ ] Implement authentication
- [ ] Sanitize inputs
- [ ] Use environment variables
- [ ] Enable security headers
- [ ] Set up firewall rules
- [ ] Regular security audits
- [ ] Monitor for vulnerabilities

### Security Middleware

```typescript
// src/middleware/security.ts
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';

export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

export const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
  },
});
```

## 🔧 Performance Optimization

### 1. Enable Compression

```bash
npm install compression
```

```typescript
import compression from 'compression';
app.use(compression());
```

### 2. Add Caching

```bash
npm install redis
```

```typescript
import { createClient } from 'redis';

const redis = createClient({
  url: process.env.REDIS_URL
});

await redis.connect();
```

### 3. Enable CDN

Use Cloudflare or similar for static assets.

## ✅ Post-Deployment

1. **Test All Endpoints**
```bash
npm run test:integration
```

2. **Monitor Logs**
```bash
vercel logs
```

3. **Check Health**
```bash
curl https://your-api.vercel.app/health
```

4. **Update Frontend**
```bash
# Update NEXT_PUBLIC_API_URL in frontend
vercel env add NEXT_PUBLIC_API_URL production
```

## 📱 Mobile Testing

Test on:
- iOS Safari
- Chrome Mobile
- Samsung Internet
- Opera Mini

## 🎯 Performance Targets

- API response time: <200ms
- Contract calls: <3s
- Frontend load: <1s
- Mobile experience: Excellent

---

**Deployment Complete!**

Your BNB Research Commons is now live in production.
