import Link from 'next/link';
import Button from '@/components/Button';
import Section from '@/components/Section';

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Autonomous
            <br />
            <span className="text-bnb-yellow">Research Funding</span>
          </h1>

          <p className="text-xl md:text-2xl text-neutral-300 leading-relaxed max-w-3xl mx-auto mb-12">
            Funded by a treasury.
            <br />
            Verified by AI.
            <br />
            Released by smart contracts.
            <br />
            Owned by researchers.
            <br />
            Open for the world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply">
              <Button size="lg" className="w-full sm:w-auto">
                Apply for a Grant
              </Button>
            </Link>
            <Link href="/grants">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Funded Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Research → IP Section */}
      <Section
        title="Research → IP"
        description="Upload deliverables. AI verifies originality. Hash stored on-chain as proof of authorship."
        className="border-t border-white/5"
      >
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="p-6 bg-white/5 border border-white/10">
            <div className="text-bnb-yellow text-3xl font-bold mb-4">1</div>
            <h3 className="text-lg font-medium text-white mb-2">Submit Work</h3>
            <p className="text-neutral-400 text-sm">
              Upload research deliverables for each milestone.
            </p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10">
            <div className="text-bnb-yellow text-3xl font-bold mb-4">2</div>
            <h3 className="text-lg font-medium text-white mb-2">AI Verification</h3>
            <p className="text-neutral-400 text-sm">
              Automated quality and originality assessment.
            </p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10">
            <div className="text-bnb-yellow text-3xl font-bold mb-4">3</div>
            <h3 className="text-lg font-medium text-white mb-2">On-Chain Proof</h3>
            <p className="text-neutral-400 text-sm">
              SHA-256 hash registered with timestamp.
            </p>
          </div>
        </div>
      </Section>

      {/* Treasury Funding Section */}
      <Section
        title="Treasury Funding"
        description="A shared treasury finances research proposals. Transparent. Autonomous. Fair."
        className="border-t border-white/5"
      >
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <div className="p-8 bg-gradient-to-br from-bnb-yellow/10 to-transparent border border-bnb-yellow/20">
            <h3 className="text-2xl font-bold text-bnb-yellow mb-4">Single Pool</h3>
            <p className="text-neutral-300 leading-relaxed">
              All contributions flow into one treasury. No fragmentation.
              No politics. Pure efficiency.
            </p>
          </div>
          <div className="p-8 bg-white/5 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">Merit-Based</h3>
            <p className="text-neutral-300 leading-relaxed">
              Funding based on proposal quality and milestone completion.
              No committees. No favoritism.
            </p>
          </div>
        </div>
      </Section>

      {/* Milestones Section */}
      <Section
        title="Milestones"
        description="Each milestone is verified autonomously. Passing one releases the next funds."
        className="border-t border-white/5"
      >
        <div className="space-y-4 mt-8">
          <div className="flex items-start gap-4 p-6 bg-black border border-white/10">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-bnb-yellow/20 flex items-center justify-center text-bnb-yellow font-bold">
              ✓
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">Incremental Release</h3>
              <p className="text-neutral-400">
                Funds released only after milestone verification. Reduces risk for contributors.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 bg-black border border-white/10">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-bnb-yellow/20 flex items-center justify-center text-bnb-yellow font-bold">
              ✓
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">Automated Verification</h3>
              <p className="text-neutral-400">
                AI checks quality, completeness, and originality. No human bottlenecks.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 bg-black border border-white/10">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-bnb-yellow/20 flex items-center justify-center text-bnb-yellow font-bold">
              ✓
            </div>
            <div>
              <h3 className="text-lg font-medium text-white mb-2">Smart Contract Execution</h3>
              <p className="text-neutral-400">
                On-chain logic ensures trustless, tamper-proof fund distribution.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Public Outputs Section */}
      <Section
        title="Public Outputs"
        description="Knowledge is open-source. Authorship stays on-chain."
        className="border-t border-white/5"
      >
        <div className="mt-8 p-8 bg-white/5 border border-white/10">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-bnb-yellow mb-4">Open Access</h3>
              <p className="text-neutral-300 leading-relaxed mb-4">
                All research outputs are publicly accessible. No paywalls.
                No gatekeepers. Maximum impact.
              </p>
              <Link href="/outputs">
                <Button variant="outline" size="sm">
                  Browse Outputs →
                </Button>
              </Link>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Provenance</h3>
              <p className="text-neutral-300 leading-relaxed">
                On-chain timestamps prove authorship and priority.
                Immutable. Verifiable. Permanent.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Regional Impact Track Section */}
      <Section
        title="Regional Impact Track (Demo)"
        description="Demo mode highlights LATAM priorities—climate resilience, circular economies, and community science powering treasury-backed grants."
        className="border-t border-white/5"
      >
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="p-6 bg-white/5 border border-white/10">
            <h3 className="text-lg font-semibold text-bnb-yellow mb-3">Southern Cone Labs</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Open science commons linking Patagonia research centers with civic organizations to publish climate-tech IP on-chain.
            </p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10">
            <h3 className="text-lg font-semibold text-bnb-yellow mb-3">Amazon Basin Stewards</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Indigenous rangers receive instant payouts once AI verifies biodiversity milestones across Brazil and Peru.
            </p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10">
            <h3 className="text-lg font-semibold text-bnb-yellow mb-3">Caribbean & Andes Cooperatives</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Water security, biofabrication, and housing pilots in Mexico, Colombia, and Ecuador share the same treasury rails.
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm text-neutral-400">
          Toggle Demo Mode to explore these reference projects built for the Regional Impact Track and see how milestones release autonomous funding.
        </p>
      </Section>

      {/* CTA Section */}
      <section className="border-t border-white/5 py-24">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to contribute?
          </h2>
          <p className="text-xl text-neutral-300 mb-8">
            Join the autonomous research revolution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/apply">
              <Button size="lg">Apply for Grant</Button>
            </Link>
            <Link href="/treasury">
              <Button size="lg" variant="outline">Contribute to Treasury</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
