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
      "Literature review and research methodology",
      "Data collection and preliminary analysis",
      "Final report and publication"
    ],
    milestoneAmounts: [3000, 4000, 3000]
  },
  {
    researcher: "0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359",
    totalAmount: 15000,
    milestoneDescriptions: [
      "Protocol design and specification",
      "Smart contract development and audit",
      "Deployment and documentation"
    ],
    milestoneAmounts: [5000, 7000, 3000]
  },
  {
    researcher: "0xdbF03B407c01E7cD3CBea99509d93f8DDDC8C6FB",
    totalAmount: 8000,
    milestoneDescriptions: [
      "Market research and competitor analysis",
      "MVP development and testing"
    ],
    milestoneAmounts: [3000, 5000]
  }
];

export const mockDeliverables = {
  highQuality: `
# Research Deliverable: Decentralized Science Funding Analysis

## Executive Summary
This comprehensive study analyzes the landscape of decentralized science (DeSci) funding mechanisms,
examining 25+ platforms and protocols. Our research identifies key patterns, challenges, and
opportunities for autonomous research funding systems.

## Methodology
We employed a mixed-methods approach combining:
- Systematic literature review (80+ papers)
- Platform analysis (25+ DeSci platforms)
- Stakeholder interviews (15 researchers, 10 funders)
- Economic modeling and simulation

## Key Findings

### 1. Funding Efficiency
Traditional grant systems average 6-12 months processing time with 15-20% overhead costs.
Blockchain-based systems reduce this to 1-4 weeks with 3-5% overhead.

### 2. Transparency & Trust
Decentralized systems score 85% higher on transparency metrics but face adoption challenges
due to technical complexity and regulatory uncertainty.

### 3. AI Verification Potential
Automated verification systems can process 95% of routine deliverables, reducing review
costs by 70% while maintaining quality standards.

## Recommendations
1. Implement hybrid governance combining AI verification with human oversight
2. Design milestone-based funding to reduce risk and improve accountability
3. Create open IP registries to establish provenance and enable collaboration
4. Develop user-friendly interfaces to lower adoption barriers

## Future Work
This research establishes foundation for Phase 2, which will develop prototype
implementation of the autonomous funding system.

## References
[Extensive bibliography of 80+ sources]

Total pages: 45
Word count: 12,500
Figures/Tables: 18
  `,

  mediumQuality: `
Research Update: DeSci Funding Analysis

Completed literature review of decentralized science funding platforms.
Analyzed 15 major platforms and identified key trends.

Main findings:
- Traditional systems are slow (6-12 months avg)
- Blockchain improves transparency
- AI can help with verification
- Need better user experience

Reviewed papers from Nature, Science, and Web3 conferences.
Documented platform features and compared approaches.

Next steps will focus on prototype development.
  `,

  lowQuality: `
I did research on decentralized funding. Found some interesting things.
Blockchain is good. AI can help. More work needed.
  `
};

export const mockIPRecords = [
  {
    content: "Novel consensus mechanism for distributed research validation",
    description: "Research paper on Byzantine fault tolerant validation",
    owner: "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed"
  },
  {
    content: "Open dataset: 10,000 annotated research grant applications",
    description: "Public dataset for ML training",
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
