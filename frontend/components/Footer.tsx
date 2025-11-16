export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-bnb-yellow font-bold text-lg mb-4">BNB Research Commons</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Autonomous research funding system.
              <br />
              Powered by BNB Chain.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Principles</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>✓ Funded by a treasury</li>
              <li>✓ Verified by AI</li>
              <li>✓ Released by smart contracts</li>
              <li>✓ Owned by researchers</li>
              <li>✓ Open for the world</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">System</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>❌ No DAOs</li>
              <li>❌ No Committees</li>
              <li>❌ No Votes</li>
              <li>✅ Fully Autonomous</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-neutral-500 text-sm">
          <p className="flex flex-col md:flex-row gap-2 md:gap-4 items-center justify-center">
            <span>Built for researchers, by researchers.</span>
            <span className="text-bnb-yellow flex items-center gap-1">
              From México with <span role="img" aria-label="yellow heart">💛</span>
            </span>
            <a
              href="https://github.com/ValenteCreativo/BNB-Research-Commons"
              target="_blank"
              rel="noopener noreferrer"
              className="text-bnb-yellow hover:underline"
            >
              GitHub Repository
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
