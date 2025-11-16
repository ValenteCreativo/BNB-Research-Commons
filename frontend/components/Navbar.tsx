'use client';

import Link from 'next/link';
import { useAppKit } from '@reown/appkit/react';
import { useState, useEffect } from 'react';
import { getTreasury } from '@/lib/api';
import { DEMO_TREASURY } from '@/lib/demo-data';
import { useDemoMode } from '@/lib/demo-context';

export default function Navbar() {
  const { open } = useAppKit();
  const { isDemoMode } = useDemoMode();
  const [treasuryBalance, setTreasuryBalance] = useState<number | null>(null);

  useEffect(() => {
    loadTreasuryBalance();
  }, [isDemoMode]);

  const loadTreasuryBalance = async () => {
    if (isDemoMode) {
      setTreasuryBalance(DEMO_TREASURY.balance);
      return;
    }

    try {
      const data = await getTreasury();
      setTreasuryBalance(data.balance);
    } catch (error) {
      setTreasuryBalance(null);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/50 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-bnb-yellow">BNB</span>
              <span className="text-white font-light">Research Commons</span>
            </Link>
            {treasuryBalance !== null && (
              <div className="hidden md:flex items-center px-3 py-1 bg-bnb-yellow/10 border border-bnb-yellow/30">
                <span className="text-xs text-neutral-400 mr-2">Treasury:</span>
                <span className="text-sm font-bold text-bnb-yellow">
                  {treasuryBalance.toLocaleString()} BNB
                </span>
              </div>
            )}
          </div>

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
