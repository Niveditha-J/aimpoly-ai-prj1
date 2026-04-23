import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import VerificationHeader from '@/components/VerificationHeader';
import StepSidebar from '@/components/StepSidebar';
import IdentityStep from '@/components/steps/IdentityStep';
import AddressStep from '@/components/steps/AddressStep';
import EducationStep from '@/components/steps/EducationStep';
import EmploymentStep from '@/components/steps/EmploymentStep';
import FinancialStep from '@/components/steps/FinancialStep';
import PhotoStep from '@/components/steps/PhotoStep';
import BackgroundCheckStep from '@/components/steps/BackgroundCheckStep';
import AdditionalDocsStep from '@/components/steps/AdditionalDocsStep';
import ReviewStep from '@/components/steps/ReviewStep';
import { STEPS, initialState, type VerificationState } from '@/types/verification';

const Index = () => {
  const [state, setState] = useState<VerificationState>(initialState);
  const scrollRef = useRef<HTMLDivElement>(null);
  const step = state.currentStep;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [step]);

  const update = useCallback(<K extends keyof VerificationState>(key: K, value: VerificationState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
  }, []);

  const completedSteps = useMemo(() => {
    const set = new Set<number>();
    if (state.identity.aadhaar || state.identity.pan) set.add(0);
    if (state.address.currentAddress && state.address.currentCity && state.address.addressProof) set.add(1);
    if (state.education.some((e) => e.institution && e.board && e.document)) set.add(2);
    if (state.employment.some((e) => e.company && e.designation)) set.add(3);
    if (state.financial.bankStatement || state.financial.salarySlip) set.add(4);
    if (state.photo.photo) set.add(5);
    if (state.backgroundCheck.consentGiven && state.backgroundCheck.noCriminalRecord && state.backgroundCheck.references.some((r) => r.name && r.email && r.phone)) set.add(6);
    set.add(7);
    if (set.size >= 8) set.add(8);
    return set;
  }, [state]);

  const goTo = (s: number) => setState((prev) => ({ ...prev, currentStep: s }));

  const renderStep = () => {
    switch (step) {
      case 0: return <IdentityStep data={state.identity} onChange={(d) => update('identity', d)} />;
      case 1: return <AddressStep data={state.address} onChange={(d) => update('address', d)} />;
      case 2: return <EducationStep data={state.education} onChange={(d) => update('education', d)} />;
      case 3: return <EmploymentStep data={state.employment} onChange={(d) => update('employment', d)} />;
      case 4: return <FinancialStep data={state.financial} onChange={(d) => update('financial', d)} />;
      case 5: return <PhotoStep data={state.photo} onChange={(d) => update('photo', d)} />;
      case 6: return <BackgroundCheckStep data={state.backgroundCheck} onChange={(d) => update('backgroundCheck', d)} />;
      case 7: return <AdditionalDocsStep data={state.additionalDocs} onChange={(d) => update('additionalDocs', d)} />;
      case 8: return <ReviewStep state={state} completedSteps={completedSteps} onGoToStep={goTo} />;
      default: return null;
    }
  };

  return (
    <div className="flex h-screen flex-col bg-background overflow-hidden">
      <VerificationHeader completedSteps={completedSteps} />

      <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">
        <StepSidebar currentStep={step} completedSteps={completedSteps} onStepClick={goTo} />

        <main className="flex flex-1 flex-col overflow-hidden">
          <div ref={scrollRef} className="flex-1 overflow-y-auto content-scroll p-4 sm:p-6 lg:p-8">
            <div key={step} className="animate-fade-in-up max-w-4xl mx-auto">
              {renderStep()}
            </div>
          </div>

          <footer className="shrink-0 flex items-center justify-between border-t border-border glass px-4 py-3 sm:px-6">
            <Button variant="outline" size="sm" disabled={step === 0} onClick={() => goTo(step - 1)} className="gap-1">
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Step {step + 1} of {STEPS.length}</span>
            </div>
            <Button size="sm" disabled={step === STEPS.length - 1} onClick={() => goTo(step + 1)} className="gradient-primary text-primary-foreground gap-1">
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Index;
