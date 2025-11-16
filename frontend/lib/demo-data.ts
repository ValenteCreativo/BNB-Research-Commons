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
    title: 'Diaspora Remittance Commons',
    abstract:
      'Designing an always-on remittance rail where Mexican and Central American families can timestamp income flows, verify recipients, and auto-release micro-grants when loved ones cross borders safely.',
    region: 'Mexico ↔ United States',
    theme: 'Migration & Remittances',
    impactSummary:
      'Reduces settlement time for cross-border remittances from 48 hours to 2 minutes with proof-of-arrival signals.',
    regionalFocus: 'Northern migration corridor and hometown associations.',
    communityImpact:
      'Families in Oaxaca and Puebla co-own ledgers that show who received funds, preventing predatory middlemen and extortion.',
    opportunityTags: ['Remittances', 'Migration Safety', 'Diaspora'],
    milestones: [
      {
        description: 'Map remittance fees + extortion touchpoints along Mexico-U.S. routes',
        completed: true,
        amount: 3000,
      },
      {
        description: 'Prototype safe-arrival attestations + escrow release',
        completed: false,
        amount: 4000,
      },
      {
        description: 'Deploy bilingual wallet UI for 5 migrant shelters',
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
    title: 'Borderland Safety Signals',
    abstract:
      'Peruvian, Colombian, and Venezuelan civic labs validating alerts from migrants traveling through jungle crossings to reduce disappearances and ransom schemes.',
    region: 'Colombia / Venezuela / Peru',
    theme: 'Safe Transit Intelligence',
    impactSummary:
      'Pays trusted shelters and patrol brigades once AI confirms that dangerous checkpoints have been reported and bypassed.',
    regionalFocus: 'Darién Gap + Andean humanitarian corridors.',
    communityImpact:
      'Provides real-time visibility for 30+ shelters and secures emergency response funds without bureaucratic lag.',
    opportunityTags: ['Humanitarian Tech', 'Security', 'Transit Alerts'],
    milestones: [
      {
        description: 'Ingest encrypted distress signals + verify authenticity',
        completed: true,
        amount: 5000,
      },
      {
        description: 'Trigger incentive payouts to field teams preventing kidnappings',
        completed: true,
        amount: 7000,
      },
      {
        description: 'Publish public-risk dashboard for civic responders',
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
    title: 'Andean Migrant Credit Loop',
    abstract:
      'Cooperatives in Colombia and Ecuador creating verifiable earning histories for migrants so they can access microcredit without predatory interest.',
    region: 'Colombia / Ecuador (Andean Ridge)',
    theme: 'Remittance Credit History',
    impactSummary:
      'Links cash-based street vendors to tamper-proof ledgers that lenders can trust.',
    regionalFocus: 'Andean cities receiving Venezuelan migrants.',
    communityImpact:
      'Women-led savings circles gain leverage to demand fair rates because every repayment is proven on-chain.',
    opportunityTags: ['Financial Access', 'Diaspora Credit', 'Women-led'],
    milestones: [
      {
        description: 'Design income-proof template + Spanish guidance',
        completed: false,
        amount: 3000,
      },
      {
        description: 'Deploy credit risk oracle for two cooperative banks',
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
    title: 'Caribbean Safe Harbor Network',
    abstract:
      'Smart sensor + identity system for migrant boats traveling from Venezuela to Caribbean islands, preventing trafficking and forced disappearances.',
    region: 'Caribbean Sea / Venezuela / Trinidad & Tobago',
    theme: 'Maritime Security',
    impactSummary:
      'Issues proof-of-life heartbeats every 20 minutes and releases fuel stipends when boats arrive safely.',
    regionalFocus: 'Caribbean maritime corridors.',
    communityImpact:
      'Coastal communities get open data to pressure authorities when vessels go dark.',
    opportunityTags: ['Maritime Safety', 'Anti-Trafficking', 'Remittances'],
    milestones: [
      {
        description: 'Baseline data-sharing agreements with coastal radios',
        completed: true,
        amount: 4000,
      },
      {
        description: 'Deploy 150 low-power beacons + AI tamper detection',
        completed: true,
        amount: 4000,
      },
      {
        description: 'Launch public SOS dashboard + emergency grants',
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
