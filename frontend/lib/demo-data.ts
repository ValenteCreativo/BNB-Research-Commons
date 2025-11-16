// Mock data for demo mode
import { Grant, Treasury, Contribution } from './api';

export const DEMO_TREASURY: Treasury = {
  balance: 50000,
  contributionCount: 15,
  recentContributions: [
    {
      contributor: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
      amount: 10000,
      timestamp: Date.now() - 86400000 * 2,
    },
    {
      contributor: '0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199',
      amount: 5000,
      timestamp: Date.now() - 86400000 * 5,
    },
    {
      contributor: '0xdD2FD4581271e230360230F9337D5c0430Bf44C0',
      amount: 15000,
      timestamp: Date.now() - 86400000 * 10,
    },
  ],
};

export const DEMO_GRANTS: Grant[] = [
  {
    id: 0,
    researcher: '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',
    totalAmount: 10000,
    releasedAmount: 3000,
    isFunded: true,
    createdAt: Date.now() - 86400000 * 30,
    title: 'Regional Impact Track: Open Science Commons',
    abstract:
      'Designing a shared repository for climate-tech research originated in Argentina, Chile, and Uruguay with transparent IP provenance.',
    region: 'Argentina / Southern Cone',
    track: 'Regional Impact Track',
    impactSummary:
      'Links Patagonia research centers with coastal policy-makers to accelerate climate mitigation projects.',
    regionalFocus: 'Southern Cone climate resilience and open science collaborations.',
    communityImpact:
      'Creates public-good research outputs for universities, cooperatives, and civic labs.',
    opportunityTags: ['Open Science', 'Climate Tech', 'Regional Commons'],
    milestones: [
      {
        description: 'Map LATAM public labs + open data readiness',
        completed: true,
        amount: 3000,
      },
      {
        description: 'Prototype shared IP vault for Patagonia consortium',
        completed: false,
        amount: 4000,
      },
      {
        description: 'Regional activation and public release',
        completed: false,
        amount: 3000,
      },
    ],
  },
  {
    id: 1,
    researcher: '0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359',
    totalAmount: 15000,
    releasedAmount: 15000,
    isFunded: true,
    createdAt: Date.now() - 86400000 * 60,
    title: 'Regional Impact Track: Amazon Climate Rail',
    abstract:
      'Peruvian and Brazilian labs measuring deforestation using satellite feeds + decentralized incentive models for rainforest stewards.',
    region: 'Brazil / Peru (Amazon Basin)',
    track: 'Regional Impact Track',
    impactSummary:
      'Pays indigenous rangers automatically when verified data proves forest preservation milestones.',
    regionalFocus: 'Amazon basin biodiversity corridors and community-owned data.',
    communityImpact:
      'Stipends 35+ forest monitors with transparent KPIs to unlock follow-on capital.',
    opportunityTags: ['ReFi', 'Biodiversity', 'Indigenous Data'],
    milestones: [
      {
        description: 'Satellite + drone data ingestion stack',
        completed: true,
        amount: 5000,
      },
      {
        description: 'AI verification + incentives for rangers',
        completed: true,
        amount: 7000,
      },
      {
        description: 'Open dashboard for regional governments',
        completed: true,
        amount: 3000,
      },
    ],
  },
  {
    id: 2,
    researcher: '0xdbF03B407c01E7cD3CBea99509d93f8DDDC8C6FB',
    totalAmount: 8000,
    releasedAmount: 0,
    isFunded: false,
    createdAt: Date.now() - 86400000 * 15,
    title: 'Regional Impact Track: Andes Biofabrication',
    abstract:
      'Cooperative in Colombia + Ecuador scaling biomaterials for affordable housing parts with circular supply chains.',
    region: 'Colombia / Ecuador (Andean Ridge)',
    track: 'Regional Impact Track',
    impactSummary:
      'Transforms agricultural waste into high-performance building materials for informal settlements.',
    regionalFocus: 'Andean circular economy and cross-border fabrication.',
    communityImpact:
      'Empowers indigenous women-led labs with autonomous payments for each milestone kit produced.',
    opportunityTags: ['Circular Economy', 'BioTech', 'Housing'],
    milestones: [
      {
        description: 'Regional biomaterial sourcing map + DAO-lite cooperative rules',
        completed: false,
        amount: 3000,
      },
      {
        description: 'Microfactory kit + QA automation for border cities',
        completed: false,
        amount: 5000,
      },
    ],
  },
  {
    id: 3,
    researcher: '0x2546BcD3c84621e976D8185a91A922aE77ECEc30',
    totalAmount: 12000,
    releasedAmount: 8000,
    isFunded: true,
    createdAt: Date.now() - 86400000 * 45,
    title: 'Regional Impact Track: Mayan Water Mesh',
    abstract:
      'Smart sensor network for groundwater monitoring across the Yucatán peninsula with community-owned IP.',
    region: 'Mexico (Yucatán / Quintana Roo)',
    track: 'Regional Impact Track',
    impactSummary:
      'Supports local cooperatives to predict drought impacts and close illegal extraction wells.',
    regionalFocus: 'Caribbean aquifer resilience and tourism corridor accountability.',
    communityImpact:
      'Publishes bilingual water data for Maya communities while timestamping every dataset on-chain.',
    opportunityTags: ['Water Security', 'Sensors', 'Community Science'],
    milestones: [
      {
        description: 'Hydrology baseline + cross-border policy scan',
        completed: true,
        amount: 4000,
      },
      {
        description: 'Deploy 150 IoT sensors + AI verification layer',
        completed: true,
        amount: 4000,
      },
      {
        description: 'Civic dashboard + emergency response drills',
        completed: false,
        amount: 4000,
      },
    ],
  },
];

export const getDemoGrant = (id: number): Grant | undefined => {
  return DEMO_GRANTS.find(g => g.id === id);
};

export const getDemoCompletedGrants = (): Grant[] => {
  return DEMO_GRANTS.filter(g =>
    g.isFunded && g.milestones.every(m => m.completed)
  );
};

export const getDemoFundedGrants = (): Grant[] => {
  return DEMO_GRANTS.filter(g => g.isFunded);
};
