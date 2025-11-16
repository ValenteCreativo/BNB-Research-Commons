'use client';

import { useState, useEffect } from 'react';
import { getTreasury, contribute, getAllGrants, type Treasury, type Grant } from '@/lib/api';
import { DEMO_TREASURY, getDemoFundedGrants } from '@/lib/demo-data';
import { useDemoMode } from '@/lib/demo-context';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import GrantCard from '@/components/GrantCard';
import toast from 'react-hot-toast';

export default function TreasuryPage() {
  const { isDemoMode } = useDemoMode();
  const [treasury, setTreasury] = useState<Treasury | null>(null);
  const [fundedGrants, setFundedGrants] = useState<Grant[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [contributorAddress, setContributorAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [isContributing, setIsContributing] = useState(false);

  useEffect(() => {
    loadData();
  }, [isDemoMode]);

  const loadData = async () => {
    if (isDemoMode) {
      setTreasury(DEMO_TREASURY);
      setFundedGrants(getDemoFundedGrants());
      return;
    }

    try {
      const [treasuryData, grantsData] = await Promise.all([
        getTreasury(),
        getAllGrants()
      ]);
      setTreasury(treasuryData);
      setFundedGrants(grantsData.grants.filter(g => g.isFunded));
    } catch (error) {
      toast.error('Failed to load treasury data');
    }
  };

  const handleContribute = async () => {
    if (!contributorAddress || !amount) {
      toast.error('Please fill in all fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (numAmount <= 0) {
      toast.error('Amount must be greater than 0');
      return;
    }

    if (isDemoMode) {
      toast.success(`[Demo] Contributed ${numAmount} BNB successfully!`);
      setIsModalOpen(false);
      setContributorAddress('');
      setAmount('');
      return;
    }

    setIsContributing(true);
    try {
      await contribute(contributorAddress, numAmount);
      toast.success(`Contributed ${numAmount} BNB successfully!`);
      setIsModalOpen(false);
      setContributorAddress('');
      setAmount('');
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to contribute');
    } finally {
      setIsContributing(false);
    }
  };

  if (!treasury) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neutral-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Treasury
          </h1>
          <p className="text-neutral-400 text-lg">
            Shared funding pool for autonomous research.
          </p>
        </div>

        {/* Treasury Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="p-8 bg-gradient-to-br from-bnb-yellow/10 to-transparent border border-bnb-yellow/30">
            <h3 className="text-sm font-medium text-neutral-400 mb-2">Treasury Balance</h3>
            <p className="text-4xl font-bold text-bnb-yellow mb-1">
              {treasury.balance.toLocaleString()}
            </p>
            <p className="text-neutral-500 text-sm">BNB</p>
          </div>

          <div className="p-8 bg-black border border-white/10">
            <h3 className="text-sm font-medium text-neutral-400 mb-2">Total Contributors</h3>
            <p className="text-4xl font-bold text-white mb-1">
              {treasury.contributionCount}
            </p>
            <p className="text-neutral-500 text-sm">Addresses</p>
          </div>

          <div className="p-8 bg-black border border-white/10 flex items-center">
            <Button size="lg" onClick={() => setIsModalOpen(true)} className="w-full">
              Contribute to Treasury
            </Button>
          </div>
        </div>

        {/* Recent Contributions */}
        {treasury.recentContributions.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Recent Contributions</h2>
            <div className="bg-black border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-medium text-neutral-400">Contributor</th>
                      <th className="px-6 py-4 text-right text-sm font-medium text-neutral-400">Amount</th>
                      <th className="px-6 py-4 text-right text-sm font-medium text-neutral-400">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {treasury.recentContributions.map((c, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-sm font-mono text-neutral-300">
                          {c.contributor.slice(0, 8)}...{c.contributor.slice(-6)}
                        </td>
                        <td className="px-6 py-4 text-right text-sm font-medium text-bnb-yellow">
                          {c.amount.toLocaleString()} BNB
                        </td>
                        <td className="px-6 py-4 text-right text-sm text-neutral-400">
                          {new Date(c.timestamp).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Funded Projects */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">
            Funded Projects ({fundedGrants.length})
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fundedGrants.map((grant) => (
              <GrantCard key={grant.id} grant={grant} />
            ))}
          </div>
          {fundedGrants.length === 0 && (
            <div className="text-center py-12 text-neutral-500">
              No funded projects yet
            </div>
          )}
        </div>

        {/* Contribute Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Contribute to Treasury"
        >
          <div className="space-y-6">
            <div>
              <p className="text-neutral-400 text-sm mb-4">
                Your contribution will fund research projects autonomously.
              </p>
            </div>

            <Input
              label="Your Wallet Address"
              placeholder="0x..."
              value={contributorAddress}
              onChange={(e) => setContributorAddress(e.target.value)}
            />

            <Input
              label="Amount (BNB)"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => setIsModalOpen(false)}
                disabled={isContributing}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleContribute}
                disabled={isContributing || !contributorAddress || !amount}
                className="flex-1"
              >
                {isContributing ? 'Contributing...' : 'Contribute'}
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
