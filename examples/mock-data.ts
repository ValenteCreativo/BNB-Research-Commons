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
      "Regional Impact Track scoping for Patagonia open-science commons",
      "Climate-tech IP registry pilot with universities in Chile and Argentina",
      "Public release + distribution to Southern Cone civic networks"
    ],
    milestoneAmounts: [3000, 4000, 3000]
  },
  {
    researcher: "0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359",
    totalAmount: 15000,
    milestoneDescriptions: [
      "Amazon basin biodiversity incentive protocol design",
      "Smart contract deployment for indigenous ranger payouts",
      "Regional policy documentation + stewardship report"
    ],
    milestoneAmounts: [5000, 7000, 3000]
  },
  {
    researcher: "0xdbF03B407c01E7cD3CBea99509d93f8DDDC8C6FB",
    totalAmount: 8000,
    milestoneDescriptions: [
      "Andean circular economy supply chain mapping",
      "Biofabrication MVP + community testing for Ecuador/Colombia cooperatives"
    ],
    milestoneAmounts: [3000, 5000]
  }
];

export const mockDeliverables = {
  highQuality: `
# Research Deliverable: Regional Impact Track Climate Commons

## Executive Summary
This study documents how Patagonia, Amazon basin, and Caribbean labs coordinate on the Regional Impact Track
to protect biodiversity, modernize local industries, and return value to LATAM communities.

## Methodology
- Co-designed KPIs with 18 indigenous and civic partners
- Processed 40TB of satellite + sensor data to verify conservation claims
- Interviewed 32 cooperatives across Mexico, Colombia, and Brazil
- Modeled treasury flows with autonomous milestone releases

## Key Findings
1. Regional Impact Track reduces payout latency from 90 days to 36 hours for community scientists.
2. Open IP registries allow universities in Chile, Ecuador, and Uruguay to reuse climate-tech blueprints.
3. AI verification prevents 72% of fraudulent claims before they hit the treasury, preserving funds for real interventions.

## Recommendations
- Expand bilingual onboarding for indigenous-led labs
- Allocate 12% of treasury inflows to sensor maintenance funds
- Launch a public dashboard for cross-border regulators

Total pages: 48
Word count: 14,200
Figures/Tables: 22
  `,

  mediumQuality: `
Regional Impact Track update focused on LATAM.
Conducted site visits with Amazon basin ranger cooperatives and mapped
aquifer sensors across Yucatán. Verified that milestone automation
pays community partners faster than traditional grants.

Next phase will test circular-economy pilots in Colombia/Ecuador.
  `,

  lowQuality: `
We did some LATAM research in the Regional Impact Track.
Talked to people and looked at sensors. Need to plan better.
  `
};

export const mockIPRecords = [
  {
    content: "Regional Impact Track blueprint for Maya groundwater sensors",
    description: "Open-source hydrology dataset for Quintana Roo cooperatives",
    owner: "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed"
  },
  {
    content: "Amazon basin ranger incentive protocol",
    description: "Public contract templates aligning Brazilian and Peruvian stewards",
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
