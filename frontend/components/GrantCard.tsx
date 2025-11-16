import Link from 'next/link';
import { Grant } from '@/lib/api';
import ProgressBar from './ProgressBar';

interface GrantCardProps {
  grant: Grant;
}

export default function GrantCard({ grant }: GrantCardProps) {
  const completedMilestones = grant.milestones.filter((m) => m.completed).length;

  return (
    <Link
      href={`/grant/${grant.id}`}
      className="block p-6 bg-black border border-white/10 hover:border-bnb-yellow/30 transition-colors group"
    >
      <div className="flex justify-between items-start mb-4 gap-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white group-hover:text-bnb-yellow transition-colors">
            {grant.title || `Grant #${grant.id}`}
          </h3>
          {grant.region && (
            <p className="text-sm text-neutral-500 mt-1">{grant.region}</p>
          )}
          {grant.track && (
            <p className="mt-2 inline-flex items-center px-2 py-1 text-xs font-semibold bg-bnb-yellow/10 text-bnb-yellow border border-bnb-yellow/20">
              {grant.track}
            </p>
          )}
        </div>
        <span
          className={`px-3 py-1 text-xs font-medium ${
            grant.isFunded
              ? 'bg-bnb-yellow/20 text-bnb-yellow'
              : 'bg-white/5 text-neutral-400'
          }`}
        >
          {grant.isFunded ? 'Funded' : 'Pending'}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-neutral-400">Researcher</span>
          <span className="text-white font-mono text-xs">
            {grant.researcher.slice(0, 6)}...{grant.researcher.slice(-4)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-neutral-400">Total Amount</span>
          <span className="text-bnb-yellow font-medium">{grant.totalAmount.toLocaleString()} BNB</span>
        </div>

        {grant.isFunded && (
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Released</span>
            <span className="text-white">
              {grant.releasedAmount.toLocaleString()} BNB
            </span>
          </div>
        )}
      </div>

      <div className="mt-6">
        <ProgressBar current={completedMilestones} total={grant.milestones.length} />
      </div>
    </Link>
  );
}
