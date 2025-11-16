'use client';

import { useState, useEffect } from 'react';
import { getAllGrants, type Grant } from '@/lib/api';
import { DEMO_GRANTS } from '@/lib/demo-data';
import { useDemoMode } from '@/lib/demo-context';
import GrantCard from '@/components/GrantCard';

export default function GrantsPage() {
  const { isDemoMode } = useDemoMode();
  const [grants, setGrants] = useState<Grant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGrants();
  }, [isDemoMode]);

  const loadGrants = async () => {
    setLoading(true);

    if (isDemoMode) {
      setGrants(DEMO_GRANTS);
      setLoading(false);
      return;
    }

    try {
      const data = await getAllGrants();
      setGrants(data.grants);
    } catch (error) {
      console.error('Failed to load grants:', error);
      setGrants([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neutral-400">Loading grants...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Research Grants
          </h1>
          <p className="text-neutral-400 text-lg">
            Browse all research grants in the system.
          </p>
          {isDemoMode && (
            <div className="mt-4 p-4 bg-bnb-yellow/10 border border-bnb-yellow/30">
              <p className="text-sm text-bnb-yellow font-medium">
                Demo Mode: Showing mock data because no live grants are published yet—use this to preview how migration, remittance, and safety projects will appear.
              </p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="p-6 bg-black border border-white/10">
            <p className="text-sm text-neutral-400 mb-2">Total Grants</p>
            <p className="text-3xl font-bold text-white">{grants.length}</p>
          </div>
          <div className="p-6 bg-black border border-white/10">
            <p className="text-sm text-neutral-400 mb-2">Funded</p>
            <p className="text-3xl font-bold text-bnb-yellow">
              {grants.filter(g => g.isFunded).length}
            </p>
          </div>
          <div className="p-6 bg-black border border-white/10">
            <p className="text-sm text-neutral-400 mb-2">Pending</p>
            <p className="text-3xl font-bold text-neutral-500">
              {grants.filter(g => !g.isFunded).length}
            </p>
          </div>
          <div className="p-6 bg-black border border-white/10">
            <p className="text-sm text-neutral-400 mb-2">Completed</p>
            <p className="text-3xl font-bold text-neutral-300">
              {grants.filter(g =>
                g.milestones.every(m => m.completed)
              ).length}
            </p>
          </div>
        </div>

        {/* Grants Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {grants.map((grant) => (
            <GrantCard key={grant.id} grant={grant} />
          ))}
        </div>

        {grants.length === 0 && (
          <div className="text-center py-24">
            <p className="text-neutral-500 text-lg mb-8">No grants yet</p>
            <a
              href="/apply"
              className="inline-block px-6 py-3 bg-bnb-yellow text-black font-medium hover:bg-bnb-yellow/90 transition-colors"
            >
              Apply for First Grant
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
