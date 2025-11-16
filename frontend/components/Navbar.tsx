'use client';

import Link from 'next/link';
import { useAppKit } from '@reown/appkit/react';

export default function Navbar() {
  const { open } = useAppKit();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/50 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-bnb-yellow">BNB</span>
            <span className="text-white font-light">Research Commons</span>
          </Link>

          <div className="flex items-center space-x-8">
            <Link
              href="/grants"
              className="text-neutral-300 hover:text-bnb-yellow transition-colors"
            >
              Grants
            </Link>
            <Link
              href="/treasury"
              className="text-neutral-300 hover:text-bnb-yellow transition-colors"
            >
              Treasury
            </Link>
            <Link
              href="/outputs"
              className="text-neutral-300 hover:text-bnb-yellow transition-colors"
            >
              Outputs
            </Link>
            <Link
              href="/whitepaper"
              className="text-neutral-300 hover:text-bnb-yellow transition-colors"
            >
              Whitepaper
            </Link>
            <button
              onClick={() => open()}
              className="px-4 py-2 bg-white/10 text-white border border-white/20 hover:border-bnb-yellow/30 transition-colors"
            >
              Connect Wallet
            </button>
            <Link
              href="/apply"
              className="px-4 py-2 bg-bnb-yellow text-black font-medium hover:bg-bnb-yellow/90 transition-colors"
            >
              Apply
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
