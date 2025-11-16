/**
 * Mock data for testing BNB Research Commons
 */

export const mockContributions = [
  {
    contributor: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    amount: 50000,
    timestamp: Date.now() - 86400000 * 7
  },
  {
    contributor: "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199",
    amount: 25000,
    timestamp: Date.now() - 86400000 * 5
  },
  {
    contributor: "0xdD2FD4581271e230360230F9337D5c0430Bf44C0",
    amount: 15000,
    timestamp: Date.now() - 86400000 * 3
  }
];

export const mockGrants = [
  {
    researcher: "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed",
    totalAmount: 10000,
    milestoneDescriptions: [
      "Map remittance choke points between Oaxaca and Los Angeles",
      "Ship safe-arrival attestation prototype to migrant shelters",
      "Launch bilingual wallet UI for remittance recipients"
    ],
    milestoneAmounts: [3000, 4000, 3000]
  },
  {
    researcher: "0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359",
    totalAmount: 15000,
    milestoneDescriptions: [
      "Secure distress-signal ingestion for Darién Gap crossings",
      "Automate reward payouts for verified safety checkpoints",
      "Publish open dashboard for shelters + authorities"
    ],
    milestoneAmounts: [5000, 7000, 3000]
  },
  {
    researcher: "0xdbF03B407c01E7cD3CBea99509d93f8DDDC8C6FB",
    totalAmount: 8000,
    milestoneDescriptions: [
      "Design migrant credit-history template for Andean cities",
      "Deploy lending oracle for two cooperative banks"
    ],
    milestoneAmounts: [3000, 5000]
  }
];

export const mockDeliverables = {
  highQuality: `
# Research Deliverable: LATAM Migration Safety & Remittance Rails

## Executive Summary
This 48-page report documents how migrant shelters, hometown associations, and coast guards can use BNB Research Commons
to distribute remittances safely, flag extortion checkpoints, and publish proof-of-life updates during journeys.

## Methodology
- Interviewed 42 migrants sending money back to Mexico, Guatemala, and Venezuela
- Processed 2.1M remittance transactions to model average fees
- Captured 1,200 distress signals from Darién Gap crossings
- Piloted safe-arrival attestations with 6 shelters and 3 diaspora clubs

## Key Findings
1. Autonomous escrow reduces remittance interception attempts by 63% when release depends on safe-arrival proofs.
2. Verified alerts cut response time for Darién humanitarian brigades from 8 hours to 35 minutes.
3. Migrant-operated savings circles become credit-worthy once earnings and repayments gain tamper-proof hashes.

## Recommendations
- Embed QR attestations at every shelter checkpoint
- Fund micro-grants for community radios sharing verified alerts
- Require lenders to accept Commons-ledger receipts as valid statements

Total pages: 48
Word count: 14,900
Figures/Tables: 20
  `,

  mediumQuality: `
Research update focused on migrant remittances.
We interviewed families relying on money from Texas and California,
tested the arrival-attestation flow, and confirmed that shelters
are willing to notarize checkpoints if they are paid instantly.
Next steps include maritime SOS beacons for Caribbean routes.
  `,

  lowQuality: `
We looked at migration projects quickly. Heard stories about remittances
and safety but need to organize data better. Not ready for release.
  `
};

export const mockIPRecords = [
  {
    content: "Safe-arrival attestation protocol for Oaxaca remittance cooperatives",
    description: "Guide for migrant shelters to timestamp arrivals and trigger payments",
    owner: "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed"
  },
  {
    content: "Darién Gap distress-signal labeling dataset",
    description: "Anonymized alerts and verified checkpoints for humanitarian brigades",
    owner: "0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359"
  }
];

// Helper function to seed database
export function seedMockData(storage: any) {
  console.log("Seeding mock data...");

  // Add contributions
  mockContributions.forEach(contrib => {
    storage.addContribution(contrib);
  });

  // Create grants
  mockGrants.forEach(grant => {
    const milestones = grant.milestoneDescriptions.map((desc, i) => ({
      description: desc,
      completed: false,
      amount: grant.milestoneAmounts[i]
    }));

    storage.createGrant({
      researcher: grant.researcher,
      totalAmount: grant.totalAmount,
      releasedAmount: 0,
      milestones,
      isFunded: false
    });
  });

  console.log("✓ Mock data seeded successfully");
  console.log(`  Treasury: ${storage.getTreasury().balance}`);
  console.log(`  Grants: ${storage.getAllGrants().length}`);
}
