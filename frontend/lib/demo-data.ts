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
    title: 'Decentralized Research Funding Mechanisms',
    abstract: 'A comprehensive study on blockchain-based research funding systems, analyzing efficiency, transparency, and accessibility across Latin America.',
    region: 'Argentina',
    milestones: [
      {
        description: 'Literature review and research methodology',
        completed: true,
        amount: 3000,
      },
      {
        description: 'Data collection and preliminary analysis',
        completed: false,
        amount: 4000,
      },
      {
        description: 'Final report and publication',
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
    title: 'Smart Contract Security in DeFi Protocols',
    abstract: 'Analyzing security vulnerabilities and best practices for smart contract development in decentralized finance applications.',
    region: 'Brazil',
    milestones: [
      {
        description: 'Security audit framework development',
        completed: true,
        amount: 5000,
      },
      {
        description: 'DeFi protocol analysis and testing',
        completed: true,
        amount: 7000,
      },
      {
        description: 'Final security recommendations report',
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
    title: 'Blockchain Applications in Healthcare',
    abstract: 'Exploring the use of blockchain technology for secure medical record management and patient data privacy in developing countries.',
    region: 'Colombia',
    milestones: [
      {
        description: 'Healthcare system analysis and requirements',
        completed: false,
        amount: 3000,
      },
      {
        description: 'Blockchain solution prototype development',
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
    title: 'Decentralized Identity Systems for LATAM',
    abstract: 'Research on self-sovereign identity solutions leveraging blockchain technology for underbanked populations in Latin America.',
    region: 'Mexico',
    milestones: [
      {
        description: 'Identity landscape analysis',
        completed: true,
        amount: 4000,
      },
      {
        description: 'DID protocol implementation',
        completed: true,
        amount: 4000,
      },
      {
        description: 'Field testing and user research',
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
