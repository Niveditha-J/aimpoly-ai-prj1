import React from 'react';
import { STEPS } from '@/types/verification';
import { Check, Fingerprint, MapPin, GraduationCap, Briefcase, Landmark, Camera, ShieldCheck, FolderPlus, ClipboardCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  Fingerprint, MapPin, GraduationCap, Briefcase, Landmark, Camera, ShieldCheck, FolderPlus, ClipboardCheck,
};

interface StepSidebarProps {
  currentStep: number;
  completedSteps: Set<number>;
  onStepClick: (step: number) => void;
}

const StepSidebar: React.FC<StepSidebarProps> = ({ currentStep, completedSteps, onStepClick }) => {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 xl:w-72 shrink-0 flex-col border-r border-border bg-card">
        <div className="flex flex-col gap-0.5 p-3 overflow-y-auto no-scrollbar flex-1">
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">Steps</p>
          {STEPS.map((step, i) => {
            const Icon = iconMap[step.icon];
            const isActive = i === currentStep;
            const isCompleted = completedSteps.has(i);
            return (
              <button
                key={i}
                onClick={() => onStepClick(i)}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all duration-200',
                  isActive && 'gradient-primary text-primary-foreground shadow-md shadow-primary/20',
                  !isActive && isCompleted && 'text-foreground hover:bg-secondary',
                  !isActive && !isCompleted && 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                )}
              >
                <span className={cn(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-all',
                  isActive && 'bg-white/20',
                  !isActive && isCompleted && 'bg-primary/10 text-primary',
                  !isActive && !isCompleted && 'bg-muted group-hover:bg-muted-foreground/10',
                )}>
                  {isCompleted && !isActive ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span className="font-medium truncate">{step.label}</span>
                {Icon && <Icon className={cn('ml-auto h-4 w-4 opacity-40 transition-opacity', isActive && 'opacity-70', !isActive && 'group-hover:opacity-60')} />}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Mobile horizontal steps */}
      <div className="flex lg:hidden w-full overflow-x-auto border-b border-border bg-card px-2 py-2 gap-1.5 no-scrollbar shrink-0">
        {STEPS.map((step, i) => {
          const isActive = i === currentStep;
          const isCompleted = completedSteps.has(i);
          return (
            <button
              key={i}
              onClick={() => onStepClick(i)}
              className={cn(
                'flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200',
                isActive && 'gradient-primary text-primary-foreground shadow-sm shadow-primary/20',
                !isActive && isCompleted && 'bg-secondary text-secondary-foreground',
                !isActive && !isCompleted && 'text-muted-foreground hover:bg-muted',
              )}
            >
              {isCompleted && !isActive ? <Check className="h-3 w-3" /> : <span>{i + 1}</span>}
              <span className="hidden sm:inline">{step.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};

export default StepSidebar;
