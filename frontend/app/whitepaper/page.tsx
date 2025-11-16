'use client';

const sections = [
  {
    title: '1. Introduction',
    paragraphs: [
      'BNB Research Commons is an autonomous protocol for decentralized funding of scientific research powered by smart contracts, AI verification, and on-chain intellectual property registration.',
      'Its mission is to contribute a new public-good primitive to the BNB Chain ecosystem: a fully automated infrastructure for scientific funding, attribution, and knowledge preservation without DAOs, committees, or intermediaries.',
      'Every funded output is verifiable, open, and preserved as an immutable public good on-chain.'
    ]
  },
  {
    title: '2. Problem Statement',
    bullets: [
      'Centralization — a handful of institutions determine who receives grants.',
      'Inefficiency — evaluation cycles take months or years.',
      'Opacity — politicized, bureaucratic decisions with limited auditability.',
      'Inequity — LATAM and other emerging regions lack resources despite strong research potential.',
      'Fragile knowledge storage — datasets remain in centralized servers that may disappear.'
    ],
    subparagraphs: [
      'Researchers across emerging regions lack trustless funding routes, verifiable authorship protection, direct economic incentives, and infrastructure for sharing public goods. There is no autonomous, always-on system that funds high-value science without human gatekeeping.'
    ]
  },
  {
    title: '3. Proposed Solution',
    bullets: [
      'Treasury-Funded Grants — shared BNB treasury (plus optional yield strategies) allocates funds to accepted proposals.',
      'Milestone-Based Releases — smart contracts release funds only when each milestone passes verification.',
      'AI Verification Layer — agents analyze deliverables for originality, structure, and clarity; outcomes trigger or block fund releases.',
      'On-Chain IP Registry — every deliverable is hashed and timestamped on BNB Chain for immutable authorship.',
      'Public-Good Access — all outputs remain open and accessible, forming a permanent knowledge base.'
    ],
    subparagraphs: [
      'The protocol requires no governance votes, no meetings, and no committees—only transparent autonomous rules.'
    ]
  },
  {
    title: '4. Design Architecture',
    paragraphs: [
      'Users → Frontend → Backend Services → Smart Contracts → BNB Chain (with AI verification feeding back into backend).'
    ],
    subsections: [
      {
        heading: 'A. Smart Contracts (Core Layer)',
        bullets: [
          'ResearchGrants.sol: createGrant(), fundGrant(), releaseMilestone(), recordIP(), contribute().',
          'Treasury Module: receives BNB contributions, locks funds per grant, and can execute future yield strategies.',
          'IP Registry Module: SHA-256 hashing, immutable timestamps, and permanent attribution.'
        ],
        note: 'Designed for minimal surface area, low gas costs, and auditability.'
      },
      {
        heading: 'B. Backend Services (Off-chain Logic)',
        bullets: [
          'Interacts with contracts without overriding them.',
          'AI verification endpoint, deliverable parsing, metadata generation.',
          'Event listeners for milestone completions and optional decentralized storage gateways (Arweave/IPFS).'
        ]
      },
      {
        heading: 'C. AI Verification Engine',
        bullets: [
          'Modular; mocked in MVP.',
          'Evaluates originality, structure, length/quality thresholds, and milestone alignment.',
          'Outputs PASS/FAIL, diagnostics, and deliverable hash.'
        ]
      },
      {
        heading: 'D. Frontend Interface',
        bullets: [
          'Streamlined flows for submitting proposals, reviewing milestones, uploading deliverables.',
          'Treasury dashboards, IP verification, and research browsing.',
          'Designed for clarity, autonomy, and user trust.'
        ]
      }
    ]
  },
  {
    title: '5. Innovation',
    subsections: [
      {
        heading: '5.1 Autonomous Funding Mechanism',
        paragraphs: ['No human committees, DAO votes, or delays. Funds move only when smart contracts and AI verification agree.']
      },
      {
        heading: '5.2 On-Chain Scientific Authorship',
        paragraphs: ['A universal primitive: intellectual property = hash(deliverable); proof = block.timestamp + transaction receipt. Scientific output becomes a permanent public good.']
      },
      {
        heading: '5.3 Immutable Open-Access Archive',
        paragraphs: ['Every funded project is permanently accessible, verifiably authored, censorship-resistant, and globally reusable.']
      },
      {
        heading: '5.4 Zero-Governance Design',
        paragraphs: ['Avoids DAO stagnation by using deterministic rules, transparent execution, verifiable computation, and trust-minimized AI checks.']
      },
      {
        heading: '5.5 LATAM-First Research Funding',
        bullets: ['Water', 'Climate', 'Health', 'Urban development', 'Biodiversity', 'Data infrastructure'],
        paragraphs: ['Empowers local researchers with global accessibility.']
      }
    ]
  },
  {
    title: '6. Market Potential',
    subsections: [
      {
        heading: '6.1 Global Research Funding Gap',
        paragraphs: ['Traditional systems exclude citizen scientists, independent researchers, early academics, and local experts. An autonomous protocol broadens participation.']
      },
      {
        heading: '6.2 Demand for Open Science',
        paragraphs: ['Governments, NGOs, DAOs, and Web3 ecosystems require reproducibility, transparency, and public access. BNB Chain can host a global commons of scientific knowledge.']
      },
      {
        heading: '6.3 Web3 Public Goods Ecosystems',
        paragraphs: ['Aligned with DeSci, public goods, LATAM impact, open data, civic tech, and RWA for research funding—positioning BNB as the backbone of decentralized scientific finance.']
      }
    ]
  },
  {
    title: '7. Roadmap',
    subsections: [
      {
        heading: 'Phase 1 — MVP (Completed)',
        bullets: ['Milestone-based funding contracts', 'IP registry contract', 'Treasury logic', 'AI mock verifier', 'Basic backend', 'Minimal frontend']
      },
      {
        heading: 'Phase 2 — Autonomous v1',
        bullets: [
          'LLM verifier',
          'Plagiarism detection',
          'Multi-file deliverables',
          'Research browsing & indexing',
          'evvm.info integration for enhanced security, efficiency, and execution speed'
        ]
      },
      {
        heading: 'Phase 3 — DeFi-Powered Treasury',
        paragraphs: ['Introduce yield strategies to fund research from generated yield while principal stays intact—an autonomous endowment on BNB Chain.']
      },
      {
        heading: 'Phase 4 — Decentralized Storage Layer',
        bullets: ['IPFS/Arweave integration', 'Signed metadata bundles', 'Permanent open-access archive']
      },
      {
        heading: 'Phase 5 — AI Milestone Agents',
        bullets: ['Task-specific validators', 'Autonomous milestone scoring', 'On-chain AI attestations']
      }
    ]
  },
  {
    title: '8. Conclusion',
    paragraphs: [
      'BNB Research Commons establishes a new public-good infrastructure for BNB Chain: a fully automated system for scientific funding, verification, and open knowledge preservation.',
      'It aligns with DeSci values and emerging-region needs, delivering a scalable, auditable, and self-sustaining model for global research.',
      'Smart contracts + AI transform science into a transparent, trustless, permanently accessible public good—turning BNB Chain into a universal knowledge engine.'
    ]
  },
  {
    title: '9. Contact',
    bullets: [
      'Project: BNB Research Commons',
      'Status: Hackathon Prototype',
      'Builder: Valentín Martínez',
      'Ecosystem: BNB Chain Public Goods + DeSci Track'
    ]
  }
];

export default function WhitepaperPage() {
  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <p className="text-sm uppercase tracking-widest text-bnb-yellow">BNB Research Commons</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Whitepaper
          </h1>
          <p className="text-neutral-300 text-lg leading-relaxed">
            Fully autonomous research funding protocol on BNB Chain with smart contracts, AI verification, and on-chain intellectual property.
          </p>
        </header>

        <section className="grid md:grid-cols-3 gap-4 bg-white/5 border border-white/10 p-6">
          {[
            ['No Committees', 'Autonomous treasury + contracts'],
            ['AI Verification', 'Deliverables scored automatically'],
            ['On-Chain IP', 'Immutable authorship + archives']
          ].map(([title, desc]) => (
            <div key={title}>
              <p className="text-sm font-semibold text-bnb-yellow uppercase tracking-wide">{title}</p>
              <p className="text-sm text-neutral-300 mt-2">{desc}</p>
            </div>
          ))}
        </section>

        {sections.map((section) => (
          <article key={section.title} className="bg-black border border-white/10 p-6 space-y-4">
            <h2 className="text-2xl font-bold text-white">{section.title}</h2>
            {section.paragraphs?.map((paragraph, idx) => (
              <p key={idx} className="text-neutral-300 leading-relaxed">{paragraph}</p>
            ))}
            {section.bullets && (
              <ul className="list-disc list-inside text-neutral-300 space-y-2">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            {section.subparagraphs?.map((paragraph, idx) => (
              <p key={idx} className="text-neutral-400 leading-relaxed">{paragraph}</p>
            ))}
            {section.subsections?.map((sub) => (
              <div key={sub.heading} className="space-y-2 mt-6 border-t border-white/5 pt-4">
                <h3 className="text-lg font-semibold text-bnb-yellow">{sub.heading}</h3>
                {sub.paragraphs?.map((paragraph, idx) => (
                  <p key={idx} className="text-neutral-300 leading-relaxed">{paragraph}</p>
                ))}
                {sub.bullets && (
                  <ul className="list-disc list-inside text-neutral-400 space-y-1">
                    {sub.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {sub.note && <p className="text-neutral-500 text-sm">{sub.note}</p>}
              </div>
            ))}
          </article>
        ))}
      </div>
    </div>
  );
}
