import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, X, Edit, Send } from 'lucide-react';
import type { VerificationState } from '@/types/verification';
import { STEPS } from '@/types/verification';
import { toast } from '@/hooks/use-toast';

interface Props {
  state: VerificationState;
  completedSteps: Set<number>;
  onGoToStep: (step: number) => void;
}

const ReviewStep: React.FC<Props> = ({ state, completedSteps, onGoToStep }) => {
  const stepSummaries = [
    { docs: [state.identity.aadhaar, state.identity.pan, state.identity.passport, state.identity.voterId, state.identity.drivingLicence].filter(Boolean).length, label: 'documents uploaded' },
    { docs: state.address.currentAddress ? 1 : 0, label: 'address filled' },
    { docs: state.education.filter((e) => e.institution).length, label: 'qualifications' },
    { docs: state.employment.filter((e) => e.company).length, label: 'employers' },
    { docs: [state.financial.bankStatement, state.financial.salarySlip, state.financial.taxReturn].filter(Boolean).length, label: 'documents' },
    { docs: state.photo.photo ? 1 : 0, label: 'photo uploaded' },
    { docs: (state.backgroundCheck.consentGiven && state.backgroundCheck.noCriminalRecord) ? 1 : 0, label: `declarations, ${state.backgroundCheck.references.filter((r) => r.name).length} references` },
    { docs: state.additionalDocs.filter((d) => d.file).length, label: 'documents' },
  ];

  const handleSubmit = () => {
    const incomplete = STEPS.slice(0, 8).filter((_, i) => !completedSteps.has(i));
    if (incomplete.length > 0) {
      toast({ title: 'Incomplete steps', description: `Please complete: ${incomplete.map((s) => s.label).join(', ')}`, variant: 'destructive' });
      return;
    }
    toast({ title: '🎉 Verification Submitted!', description: 'Your documents have been submitted for review.' });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Review & Submit</h2>
        <p className="mt-1 text-sm text-muted-foreground">Review all your information before final submission</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {STEPS.slice(0, 8).map((step, i) => {
          const completed = completedSteps.has(i);
          const summary = stepSummaries[i];
          return (
            <Card key={i} className={`card-hover cursor-pointer ${completed ? 'border-primary/20' : 'border-destructive/20'}`} onClick={() => onGoToStep(i)}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">{step.label}</CardTitle>
                  <div className="flex items-center gap-1.5">
                    <Badge variant={completed ? 'default' : 'destructive'} className={`text-[10px] ${completed ? 'gradient-primary border-0' : ''}`}>
                      {completed ? <><Check className="mr-1 h-3 w-3" />Done</> : <><X className="mr-1 h-3 w-3" />Pending</>}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e) => { e.stopPropagation(); onGoToStep(i); }}>
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">{summary.docs} {summary.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-center pt-4">
        <Button onClick={handleSubmit} className="gradient-primary h-12 px-10 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 gap-2">
          <Send className="h-4 w-4" />
          Submit Verification
        </Button>
      </div>
    </div>
  );
};

export default ReviewStep;
