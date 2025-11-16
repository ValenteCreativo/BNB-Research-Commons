'use client';

import { useState } from 'react';
import { Milestone } from '@/lib/api';
import Button from './Button';
import Modal from './Modal';

interface MilestoneCardProps {
  milestone: Milestone;
  index: number;
  grantId: number;
  isFunded: boolean;
  onSubmit: (index: number, deliverable: string) => Promise<void>;
}

export default function MilestoneCard({
  milestone,
  index,
  grantId,
  isFunded,
  onSubmit,
}: MilestoneCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deliverable, setDeliverable] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!deliverable.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmit(index, deliverable);
      setIsModalOpen(false);
      setDeliverable('');
    } catch (error) {
      console.error('Failed to submit deliverable:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div
        className={`p-6 border ${
          milestone.completed
            ? 'bg-bnb-yellow/5 border-bnb-yellow/30'
            : 'bg-black border-white/10'
        }`}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm font-medium text-neutral-400">
                Milestone {index + 1}
              </span>
              {milestone.completed && (
                <span className="px-2 py-1 bg-bnb-yellow/20 text-bnb-yellow text-xs font-medium">
                  ✓ Completed
                </span>
              )}
            </div>
            <p className="text-white leading-relaxed">{milestone.description}</p>
          </div>
          <div className="text-right ml-4">
            <p className="text-bnb-yellow font-bold text-lg">{milestone.amount.toLocaleString()}</p>
            <p className="text-neutral-500 text-sm">BNB</p>
          </div>
        </div>

        {!milestone.completed && isFunded && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsModalOpen(true)}
            className="w-full mt-4"
          >
            Submit Deliverable
          </Button>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Submit Deliverable">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Milestone {index + 1}
            </label>
            <p className="text-neutral-400 text-sm mb-4">{milestone.description}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Deliverable Content
            </label>
            <textarea
              value={deliverable}
              onChange={(e) => setDeliverable(e.target.value)}
              placeholder="Enter your research deliverable here... (must be comprehensive and detailed)"
              className="w-full h-64 px-4 py-3 bg-black border border-white/10 text-white placeholder:text-neutral-600 focus:outline-none focus:border-bnb-yellow transition-colors resize-none font-mono text-sm"
            />
            <p className="text-neutral-500 text-xs mt-2">
              AI will verify quality (min. 50 words, structured content)
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              disabled={isSubmitting}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              disabled={!deliverable.trim() || isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? 'Submitting...' : 'Submit & Verify'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
