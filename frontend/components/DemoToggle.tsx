'use client';

import { useDemoMode } from '@/lib/demo-context';

export default function DemoToggle() {
  const { isDemoMode, toggleDemoMode } = useDemoMode();

  return (
    <div className="fixed top-20 right-4 z-40 flex items-center gap-3">
      {isDemoMode && (
        <span className="px-3 py-1 bg-bnb-yellow text-black text-sm font-bold">
          [Demo]
        </span>
      )}
      <button
        onClick={toggleDemoMode}
        className={`px-4 py-2 text-sm font-medium transition-colors ${
          isDemoMode
            ? 'bg-bnb-yellow text-black hover:bg-bnb-yellow/90'
            : 'bg-white/10 text-white border border-white/20 hover:border-bnb-yellow/30'
        }`}
        title={isDemoMode ? 'Switch to Live Mode' : 'Switch to Demo Mode'}
      >
        {isDemoMode ? 'Exit Demo' : 'Demo Mode'}
      </button>
    </div>
  );
}
