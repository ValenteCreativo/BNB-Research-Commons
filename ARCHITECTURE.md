# System Architecture

Visual overview of BNB Research Commons system architecture.

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    BNB Research Commons                      │
│                                                              │
│  Funded by treasury → Verified by AI → Released by contracts │
└─────────────────────────────────────────────────────────────┘

                            ▼

┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│              │      │              │      │              │
│   Frontend   │◄────►│   Backend    │◄────►│  Blockchain  │
│   Next.js    │      │  Express API │      │   BNB Chain  │
│              │      │              │      │              │
└──────────────┘      └──────────────┘      └──────────────┘
      │                      │                      │
      │                      │                      │
      ▼                      ▼                      ▼
  User Actions         Processing Logic      Smart Contract
```

---

## 📊 Component Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
├─────────────────────────────────────────────────────────────┤
│  • Grant Application Form                                    │
│  • Treasury Dashboard                                        │
│  • Deliverable Submission                                    │
│  • IP Registry Viewer                                        │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Backend API                             │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   IP     │  │  Grants  │  │ Treasury │  │Milestones│   │
│  │  Routes  │  │  Routes  │  │  Routes  │  │  Routes  │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │              │             │          │
│       └─────────────┴──────────────┴─────────────┘          │
│                          │                                  │
│              ┌───────────┴───────────┐                      │
│              ▼                       ▼                      │
│       ┌─────────────┐        ┌─────────────┐               │
│       │   Storage   │        │  AI Service │               │
│       │  (In-Memory)│        │   (Mock)    │               │
│       └─────────────┘        └─────────────┘               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Smart Contract                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ResearchGrants.sol                                          │
│  ├─ Grant Management                                         │
│  ├─ Milestone System                                         │
│  ├─ IP Registry                                              │
│  └─ Treasury                                                 │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagrams

### 1. Grant Application Flow

```
Researcher
    │
    │ 1. Submit Application
    ▼
┌─────────────┐
│   Frontend  │
└──────┬──────┘
       │ 2. POST /api/apply-grant
       ▼
┌─────────────┐
│   Backend   │
│  - Validate │
│  - Create   │
└──────┬──────┘
       │ 3. Store Grant
       ▼
┌─────────────┐
│   Storage   │ → Grant Created ✓
└─────────────┘
```

### 2. Milestone Verification Flow

```
Researcher
    │
    │ 1. Submit Deliverable
    ▼
┌─────────────┐
│   Frontend  │
└──────┬──────┘
       │ 2. POST /api/finalize-deliverable
       ▼
┌─────────────┐
│   Backend   │
└──────┬──────┘
       │ 3. Verify
       ▼
┌─────────────┐
│ AI Service  │ → Score: 0.92
└──────┬──────┘
       │ 4. If PASS
       ▼
┌─────────────┐
│  Hash SHA256│ → 0x7d8a...
└──────┬──────┘
       │ 5. Register IP
       ▼
┌─────────────┐
│  IP Storage │ → Registered ✓
└──────┬──────┘
       │ 6. Release Funds
       ▼
┌─────────────┐
│   Treasury  │ → Transferred ✓
└─────────────┘
```

### 3. Treasury Contribution Flow

```
Contributor
    │
    │ 1. Add Funds
    ▼
┌─────────────┐
│   Frontend  │
└──────┬──────┘
       │ 2. POST /api/contribute
       ▼
┌─────────────┐
│   Backend   │
│  - Validate │
└──────┬──────┘
       │ 3. Update Balance
       ▼
┌─────────────┐
│   Storage   │ → Balance++ ✓
└──────┬──────┘
       │ 4. (Optional) On-Chain
       ▼
┌─────────────┐
│   Contract  │ → contribute() ✓
└─────────────┘
```

---

## 💾 Data Models

### Grant Model

```typescript
Grant {
  id: number
  researcher: string (address)
  totalAmount: number
  releasedAmount: number
  milestones: Milestone[]
  isFunded: boolean
  createdAt: timestamp
}
```

### Milestone Model

```typescript
Milestone {
  description: string
  completed: boolean
  amount: number
}
```

### IP Record Model

```typescript
IPRecord {
  hash: string (SHA-256)
  owner: string (address)
  timestamp: number
  description: string (optional)
}
```

### Treasury Model

```typescript
Treasury {
  balance: number
  contributions: Contribution[]
}

Contribution {
  contributor: string (address)
  amount: number
  timestamp: number
}
```

---

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Security Layers                         │
└─────────────────────────────────────────────────────────────┘

Layer 1: Input Validation
  ├─ Type checking
  ├─ Range validation
  └─ Format verification

Layer 2: Business Logic
  ├─ State validation
  ├─ Permission checks
  └─ Amount calculations

Layer 3: Storage
  ├─ Atomic operations
  ├─ Consistency checks
  └─ Error handling

Layer 4: Smart Contract
  ├─ Require statements
  ├─ Reentrancy guards
  └─ Access control

Layer 5: Network
  ├─ CORS configuration
  ├─ HTTPS/SSL
  └─ Rate limiting
```

---

## 🚀 Deployment Architecture

### Development

```
┌──────────────┐
│  localhost   │
│  :3000       │ Frontend
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  localhost   │
│  :3001       │ Backend
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ BSC Testnet  │ Smart Contract
└──────────────┘
```

### Production

```
┌──────────────┐
│   Vercel     │ Frontend
└──────┬───────┘
       │ HTTPS
       ▼
┌──────────────┐
│   Vercel     │ Backend API
│   Railway    │
│   DO App     │
└──────┬───────┘
       │
       ├─────────────┐
       │             │
       ▼             ▼
┌──────────────┐ ┌──────────────┐
│  PostgreSQL  │ │  BSC Mainnet │
│   Database   │ │   Contract   │
└──────────────┘ └──────────────┘
```

---

## 📈 Scalability Strategy

### Current (MVP)

```
In-Memory Storage
  ├─ Fast reads/writes
  ├─ No persistence
  └─ Single instance
```

### Production

```
PostgreSQL Database
  ├─ Persistent storage
  ├─ ACID compliance
  └─ Horizontal scaling

Redis Cache
  ├─ Fast lookups
  ├─ Session management
  └─ Rate limiting

Load Balancer
  ├─ Multiple instances
  ├─ High availability
  └─ Auto-scaling
```

---

## 🔧 Technology Stack

```
Frontend
  ├─ Next.js 14
  ├─ React 18
  ├─ TypeScript
  └─ Tailwind CSS

Backend
  ├─ Node.js 18+
  ├─ Express
  ├─ TypeScript
  └─ CORS

Smart Contract
  ├─ Solidity 0.8.20
  ├─ Hardhat
  └─ OpenZeppelin (compatible)

Infrastructure
  ├─ Vercel / Railway / DO
  ├─ PostgreSQL (production)
  ├─ Redis (optional)
  └─ BNB Smart Chain
```

---

## 🎯 API Architecture

```
/api
  ├─ /ip
  │   ├─ POST /register-ip
  │   ├─ POST /verify-ip
  │   └─ GET  /ip/:hash
  │
  ├─ /treasury
  │   ├─ POST /contribute
  │   ├─ GET  /treasury
  │   └─ GET  /treasury/contributions
  │
  ├─ /grants
  │   ├─ POST /apply-grant
  │   ├─ GET  /grant/:id
  │   ├─ GET  /grants
  │   └─ POST /fund-grant/:id
  │
  └─ /milestones
      ├─ POST /verify-milestone
      ├─ POST /release-milestone
      ├─ POST /finalize-deliverable
      └─ GET  /grant/:id/milestones
```

---

## 🔄 State Management

### Grant Lifecycle

```
┌─────────────┐
│   Created   │ Initial state
└──────┬──────┘
       │ fund-grant
       ▼
┌─────────────┐
│   Funded    │ Ready for work
└──────┬──────┘
       │ finalize-deliverable (milestone 0)
       ▼
┌─────────────┐
│  Milestone  │ Funds released
│  1 Complete │
└──────┬──────┘
       │ Continue...
       ▼
┌─────────────┐
│     All     │ Fully completed
│  Milestones │
│  Complete   │
└─────────────┘
```

### Milestone States

```
pending → in_verification → verified → funds_released → completed
   │            │              │            │
   │            │              │            │
   └────────────┴──────────────┴────────────┘
              (if failed, retry)
```

---

## 🧩 Module Dependencies

```
index.ts
  ├─ routes/
  │   ├─ ip.ts → utils/hash.ts
  │   ├─ grants.ts → services/storage.ts
  │   ├─ treasury.ts → services/storage.ts
  │   └─ milestones.ts → services/ai.ts
  │                    → services/storage.ts
  │                    → utils/hash.ts
  │
  ├─ services/
  │   ├─ ai.ts (no deps)
  │   └─ storage.ts → types/index.ts
  │
  └─ types/
      └─ index.ts (no deps)
```

**Clean dependency tree → Easy testing**

---

## 🎨 Design Philosophy

```
Minimalism
  ├─ No unnecessary features
  ├─ Simple, clear code
  └─ Essential functionality only

Elegance
  ├─ Readable variable names
  ├─ Short functions
  └─ Logical organization

Autonomy
  ├─ No human gatekeepers
  ├─ AI verification
  └─ Smart contract execution
```

---

**Architecture Summary:**
Clean, minimal, autonomous system with clear separation of concerns.
