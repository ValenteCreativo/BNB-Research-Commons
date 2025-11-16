'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getGrant, finalizeDeliverable, type Grant } from '@/lib/api';
import { getDemoGrant } from '@/lib/demo-data';
import { useDemoMode } from '@/lib/demo-context';
import ProgressBar from '@/components/ProgressBar';
import MilestoneCard from '@/components/MilestoneCard';
import toast from 'react-hot-toast';

export default function GrantDetailPage() {
  const params = useParams();
  const { isDemoMode } = useDemoMode();
  const [grant, setGrant] = useState<Grant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGrant();
  }, [params.id, isDemoMode]);

  const loadGrant = async () => {
    setLoading(true);

    if (isDemoMode) {
      const demoGrant = getDemoGrant(Number(params.id));
      setGrant(demoGrant || null);
      setLoading(false);
      return;
    }

    try {
      const data = await getGrant(Number(params.id));
      setGrant(data);
    } catch (error) {
      toast.error('Failed to load grant details');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDeliverable = async (milestoneIndex: number, deliverable: string) => {
    if (!grant) return;

    if (isDemoMode) {
      toast.success(
        `[Demo] Milestone ${milestoneIndex + 1} verified! Funds released.`,
        { duration: 5000 }
      );
      return;
    }

    try {
      const result = await finalizeDeliverable({
        grantId: grant.id,
        milestoneIndex,
        deliverable,
      });

      if (result.success) {
        toast.success(
          `Milestone ${milestoneIndex + 1} verified! ${result.released} BNB released.`,
          { duration: 5000 }
        );
        loadGrant(); // Reload to show updated state
      } else {
        toast.error('Deliverable failed AI verification');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit deliverable');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neutral-400">Loading grant details...</div>
      </div>
    );
  }

  if (!grant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neutral-400">Grant not found</div>
      </div>
    );
  }

  const completedMilestones = grant.milestones.filter(m => m.completed).length;

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {grant.title || `Grant #${grant.id}`}
              </h1>
              {grant.region && (
                <p className="text-xl text-neutral-400 mb-2">{grant.region}</p>
              )}
              {grant.track && (
                <span className="inline-flex items-center px-3 py-1 bg-bnb-yellow/20 text-bnb-yellow text-sm font-semibold tracking-wide uppercase">
                  {grant.track}
                </span>
              )}
            </div>
            <span
              className={`px-4 py-2 text-sm font-medium ${
                grant.isFunded
                  ? 'bg-bnb-yellow/20 text-bnb-yellow'
                  : 'bg-white/10 text-neutral-400'
              }`}
            >
              {grant.isFunded ? 'Funded' : 'Pending Funding'}
            </span>
          </div>

          {grant.abstract && (
            <div className="p-6 bg-white/5 border border-white/10">
              <h3 className="text-lg font-medium text-neutral-400 mb-3">Abstract</h3>
              <p className="text-neutral-300 leading-relaxed">{grant.abstract}</p>
            </div>
          )}

          {(grant.impactSummary || grant.regionalFocus || grant.communityImpact) && (
            <div className="grid md:grid-cols-3 gap-4">
              {grant.impactSummary && (
                <div className="p-5 bg-black border border-white/10">
                  <p className="text-sm text-neutral-500 mb-2">Impact Summary</p>
                  <p className="text-white text-sm leading-relaxed">{grant.impactSummary}</p>
                </div>
              )}
              {grant.regionalFocus && (
                <div className="p-5 bg-black border border-white/10">
                  <p className="text-sm text-neutral-500 mb-2">Regional Focus</p>
                  <p className="text-white text-sm leading-relaxed">{grant.regionalFocus}</p>
                </div>
              )}
              {grant.communityImpact && (
                <div className="p-5 bg-black border border-white/10">
                  <p className="text-sm text-neutral-500 mb-2">Community Benefit</p>
                  <p className="text-white text-sm leading-relaxed">{grant.communityImpact}</p>
                </div>
              )}
            </div>
          )}

          {grant.opportunityTags && grant.opportunityTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {grant.opportunityTags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs uppercase tracking-wide bg-white/5 text-neutral-400 border border-white/10 px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Grant Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-6 bg-black border border-white/10">
              <p className="text-sm text-neutral-400 mb-2">Researcher</p>
              <p className="text-white font-mono text-xs">
                {grant.researcher.slice(0, 10)}...{grant.researcher.slice(-8)}
              </p>
            </div>
            <div className="p-6 bg-black border border-white/10">
              <p className="text-sm text-neutral-400 mb-2">Total Amount</p>
              <p className="text-2xl font-bold text-bnb-yellow">
                {grant.totalAmount.toLocaleString()}
              </p>
              <p className="text-neutral-500 text-sm">BNB</p>
            </div>
            <div className="p-6 bg-black border border-white/10">
              <p className="text-sm text-neutral-400 mb-2">Released</p>
              <p className="text-2xl font-bold text-white">
                {grant.releasedAmount.toLocaleString()}
              </p>
              <p className="text-neutral-500 text-sm">BNB</p>
            </div>
            <div className="p-6 bg-black border border-white/10">
              <p className="text-sm text-neutral-400 mb-2">Remaining</p>
              <p className="text-2xl font-bold text-neutral-300">
                {(grant.totalAmount - grant.releasedAmount).toLocaleString()}
              </p>
              <p className="text-neutral-500 text-sm">BNB</p>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-12">
          <ProgressBar current={completedMilestones} total={grant.milestones.length} />
        </div>

        {/* Milestones */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">
            Milestones ({completedMilestones}/{grant.milestones.length})
          </h2>
          <div className="space-y-4">
            {grant.milestones.map((milestone, index) => (
              <MilestoneCard
                key={index}
                milestone={milestone}
                index={index}
                grantId={grant.id}
                isFunded={grant.isFunded}
                onSubmit={handleSubmitDeliverable}
              />
            ))}
          </div>
        </div>

        {/* Completion Badge */}
        {completedMilestones === grant.milestones.length && (
          <div className="mt-12 p-8 bg-gradient-to-r from-bnb-yellow/20 to-transparent border border-bnb-yellow/30 text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-bnb-yellow mb-2">Grant Completed!</h3>
            <p className="text-neutral-300">
              All milestones have been verified and funds released.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
