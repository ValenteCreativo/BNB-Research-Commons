'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { applyForGrant } from '@/lib/api';
import Input from '@/components/Input';
import Button from '@/components/Button';
import toast from 'react-hot-toast';

const LATAM_COUNTRIES = [
  'Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia',
  'Costa Rica', 'Cuba', 'Dominican Republic', 'Ecuador', 'El Salvador',
  'Guatemala', 'Haiti', 'Honduras', 'Mexico', 'Nicaragua',
  'Panama', 'Paraguay', 'Peru', 'Puerto Rico', 'Uruguay', 'Venezuela'
];

interface Milestone {
  description: string;
  amount: number;
}

export default function ApplyPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [title, setTitle] = useState('');
  const [abstract, setAbstract] = useState('');
  const [region, setRegion] = useState('');
  const [researcher, setResearcher] = useState('');
  const [milestones, setMilestones] = useState<Milestone[]>([
    { description: '', amount: 0 }
  ]);

  const totalAmount = milestones.reduce((sum, m) => sum + (m.amount || 0), 0);

  const addMilestone = () => {
    setMilestones([...milestones, { description: '', amount: 0 }]);
  };

  const removeMilestone = (index: number) => {
    if (milestones.length > 1) {
      setMilestones(milestones.filter((_, i) => i !== index));
    }
  };

  const updateMilestone = (index: number, field: keyof Milestone, value: string | number) => {
    const updated = [...milestones];
    updated[index] = { ...updated[index], [field]: value };
    setMilestones(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !abstract || !region || !researcher) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (milestones.some(m => !m.description || m.amount <= 0)) {
      toast.error('All milestones must have a description and amount > 0');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await applyForGrant({
        researcher,
        totalAmount,
        milestoneDescriptions: milestones.map(m => m.description),
        milestoneAmounts: milestones.map(m => m.amount),
        title,
        abstract,
        region,
      });

      toast.success('Grant application submitted successfully!');
      router.push(`/grant/${result.grantId}`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Apply for Research Grant
          </h1>
          <p className="text-neutral-400 text-lg">
            Submit your research proposal for autonomous funding consideration.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-black border border-white/10 p-8">
            <h2 className="text-2xl font-bold text-bnb-yellow mb-6">Project Information</h2>

            <div className="space-y-6">
              <Input
                label="Project Title *"
                placeholder="Enter your research project title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">
                  Abstract *
                </label>
                <textarea
                  value={abstract}
                  onChange={(e) => setAbstract(e.target.value)}
                  placeholder="Provide a detailed abstract of your research proposal..."
                  className="w-full h-48 px-4 py-3 bg-black border border-white/10 text-white placeholder:text-neutral-600 focus:outline-none focus:border-bnb-yellow transition-colors resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">
                  Region (LATAM) *
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:outline-none focus:border-bnb-yellow transition-colors"
                  required
                >
                  <option value="">Select your country</option>
                  {LATAM_COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Researcher Wallet Address *"
                placeholder="0x..."
                value={researcher}
                onChange={(e) => setResearcher(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="bg-black border border-white/10 p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-bnb-yellow">Milestones</h2>
              <Button type="button" variant="outline" size="sm" onClick={addMilestone}>
                + Add Milestone
              </Button>
            </div>

            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div key={index} className="p-6 bg-white/5 border border-white/10">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-medium text-white">Milestone {index + 1}</h3>
                    {milestones.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeMilestone(index)}
                        className="text-neutral-500 hover:text-red-500 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <Input
                      placeholder="Milestone description"
                      value={milestone.description}
                      onChange={(e) => updateMilestone(index, 'description', e.target.value)}
                      required
                    />
                    <Input
                      type="number"
                      placeholder="Amount (BNB)"
                      value={milestone.amount || ''}
                      onChange={(e) => updateMilestone(index, 'amount', parseFloat(e.target.value) || 0)}
                      required
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-bnb-yellow/10 border border-bnb-yellow/30">
              <div className="flex justify-between items-center">
                <span className="text-neutral-300 font-medium">Total Requested</span>
                <span className="text-2xl font-bold text-bnb-yellow">
                  {totalAmount.toLocaleString()} BNB
                </span>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Submitting Application...' : 'Submit Grant Application'}
          </Button>
        </form>
      </div>
    </div>
  );
}
