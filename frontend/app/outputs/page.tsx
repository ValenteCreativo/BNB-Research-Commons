'use client';

import { useState, useEffect } from 'react';
import { getAllGrants, type Grant } from '@/lib/api';
import { getDemoCompletedGrants } from '@/lib/demo-data';
import { useDemoMode } from '@/lib/demo-context';

export default function OutputsPage() {
  const { isDemoMode } = useDemoMode();
  const [completedGrants, setCompletedGrants] = useState<Grant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOutputs();
  }, [isDemoMode]);

  const loadOutputs = async () => {
    setLoading(true);

    if (isDemoMode) {
      setCompletedGrants(getDemoCompletedGrants());
      setLoading(false);
      return;
    }

    try {
      const { grants } = await getAllGrants();
      const completed = grants.filter(g =>
        g.isFunded && g.milestones.every(m => m.completed)
      );
      setCompletedGrants(completed);
    } catch (error) {
      console.error('Failed to load outputs:', error);
      setCompletedGrants([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neutral-400">Loading outputs...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Public Outputs
          </h1>
          <p className="text-neutral-400 text-lg">
            Open-source research outputs with on-chain provenance.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="p-6 bg-gradient-to-br from-bnb-yellow/10 to-transparent border border-bnb-yellow/30">
            <p className="text-sm text-neutral-400 mb-2">Completed</p>
            <p className="text-3xl font-bold text-bnb-yellow">{completedGrants.length}</p>
          </div>
          <div className="p-6 bg-black border border-white/10">
            <p className="text-sm text-neutral-400 mb-2">Total Milestones</p>
            <p className="text-3xl font-bold text-white">
              {completedGrants.reduce((sum, g) => sum + g.milestones.length, 0)}
            </p>
          </div>
          <div className="p-6 bg-black border border-white/10">
            <p className="text-sm text-neutral-400 mb-2">Funds Released</p>
            <p className="text-3xl font-bold text-neutral-300">
              {completedGrants.reduce((sum, g) => sum + g.releasedAmount, 0).toLocaleString()}
            </p>
            <p className="text-neutral-500 text-sm mt-1">BNB</p>
          </div>
          <div className="p-6 bg-black border border-white/10">
            <p className="text-sm text-neutral-400 mb-2">Researchers</p>
            <p className="text-3xl font-bold text-neutral-300">
              {new Set(completedGrants.map(g => g.researcher)).size}
            </p>
          </div>
        </div>

        {/* Outputs Grid */}
        <div className="space-y-6">
          {completedGrants.map((grant) => (
            <div
              key={grant.id}
              className="bg-black border border-white/10 hover:border-bnb-yellow/30 transition-colors p-8"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {grant.title || `Grant #${grant.id}`}
                  </h2>
                  {grant.region && (
                    <p className="text-neutral-500">{grant.region}</p>
                  )}
                </div>
                <span className="px-3 py-1 bg-bnb-yellow/20 text-bnb-yellow text-sm font-medium">
                  ✓ Completed
                </span>
              </div>

              {grant.abstract && (
                <p className="text-neutral-300 mb-6 leading-relaxed">
                  {grant.abstract}
                </p>
              )}

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-white/5">
                  <p className="text-sm text-neutral-400 mb-1">Researcher</p>
                  <p className="text-white font-mono text-xs">
                    {grant.researcher.slice(0, 12)}...{grant.researcher.slice(-10)}
                  </p>
                </div>
                <div className="p-4 bg-white/5">
                  <p className="text-sm text-neutral-400 mb-1">Total Funding</p>
                  <p className="text-lg font-bold text-bnb-yellow">
                    {grant.totalAmount.toLocaleString()} BNB
                  </p>
                </div>
                <div className="p-4 bg-white/5">
                  <p className="text-sm text-neutral-400 mb-1">Milestones</p>
                  <p className="text-lg font-bold text-white">
                    {grant.milestones.length} completed
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <h3 className="text-sm font-medium text-neutral-400 mb-4">Deliverables</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {grant.milestones.map((milestone, index) => (
                    <div key={index} className="p-4 bg-white/5 border border-white/10">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm font-medium text-white">
                          Milestone {index + 1}
                        </p>
                        <span className="text-xs text-bnb-yellow">✓ Verified</span>
                      </div>
                      <p className="text-sm text-neutral-400">
                        {milestone.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex gap-4">
                <a
                  href={`/grant/${grant.id}`}
                  className="px-4 py-2 bg-bnb-yellow text-black font-medium hover:bg-bnb-yellow/90 transition-colors text-sm"
                >
                  View Full Details
                </a>
                <button className="px-4 py-2 border border-white/10 text-white hover:border-bnb-yellow/30 transition-colors text-sm">
                  Verify On-Chain
                </button>
              </div>
            </div>
          ))}
        </div>

        {completedGrants.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl mb-6">📚</div>
            <p className="text-neutral-500 text-lg mb-2">No completed research yet</p>
            <p className="text-neutral-600 text-sm">
              Outputs will appear here as grants are completed
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
