import React from 'react';
import { Progress } from '@/components/ui/progress';
import { STEPS } from '@/types/verification';

interface VerificationHeaderProps {
  completedSteps: Set<number>;
}

const VerificationHeader: React.FC<VerificationHeaderProps> = ({ completedSteps }) => {
  const pct = Math.round((completedSteps.size / STEPS.length) * 100);

  return (
    <header className="shrink-0 glass border-b border-border px-4 py-3 sm:px-6 z-20 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex items-center gap-3">
          <img src="/aimploy-wordmark.png" alt="AIMploy" className="h-7 sm:h-8" />
          <div className="h-5 w-px bg-border" />
          <span className="text-xs font-semibold tracking-tight text-foreground sm:text-sm">Background Verification</span>
        </div>
        <div className="flex flex-1 items-center gap-3">
          <Progress value={pct} className="h-2 flex-1 bg-muted [&>div]:gradient-primary [&>div]:transition-all [&>div]:duration-500" />
          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">{pct}%</span>
        </div>
      </div>
    </header>
  );
};

export default VerificationHeader;
