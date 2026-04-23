import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Users, Plus, Trash2 } from 'lucide-react';
import type { BackgroundCheckData, ReferenceEntry } from '@/types/verification';
import { supabase } from "@/lib/supabaseClient";   // <-- added

interface Props {
  data: BackgroundCheckData;
  onChange: (data: BackgroundCheckData) => void;
}

const BackgroundCheckStep: React.FC<Props> = ({ data, onChange }) => {

  // Supabase save function
  const saveToSupabase = async (payload: BackgroundCheckData) => {
    try {
      const userId = "test-user"; // replace later with real auth user

      const { error } = await supabase
        .from("background_checks")
        .upsert({
          user_id: userId,
          consent_given: payload.consentGiven,
          no_criminal_record: payload.noCriminalRecord,
          reference_list: payload.references
        });

      if (error) throw error;

    } catch (err) {
      console.error("Supabase save failed:", err);
    }
  };

  const updateRef = (id: string, field: keyof ReferenceEntry, value: string) => {
    const updated = {
      ...data,
      references: data.references.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    };

    onChange(updated);
    saveToSupabase(updated); // <-- added
  };

  const addRef = () => {
    const updated = {
      ...data,
      references: [...data.references, { id: Date.now().toString(), name: '', email: '', phone: '', relationship: '', company: '' }],
    };

    onChange(updated);
    saveToSupabase(updated); // <-- added
  };

  const removeRef = (id: string) => {
    if (data.references.length <= 1) return;

    const updated = { ...data, references: data.references.filter((r) => r.id !== id) };

    onChange(updated);
    saveToSupabase(updated); // <-- added
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Background Check</h2>
        <p className="mt-1 text-sm text-muted-foreground">Provide consent, declarations, and references for background verification</p>
      </div>

      <Card className="card-hover">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
            <CardTitle className="text-sm sm:text-base">Consent & Declaration</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">

          <label className="flex items-start gap-3 rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/30 transition-colors">
            <Checkbox
              id="consent"
              checked={data.consentGiven}
              onCheckedChange={(c) => {
                const updated = { ...data, consentGiven: !!c };
                onChange(updated);
                saveToSupabase(updated); // <-- added
              }}
              className="mt-0.5"
            />
            <span className="text-sm leading-relaxed text-foreground">
              I hereby authorize AIMploy and its partners to conduct a background verification check, including but not limited to identity, address, education, employment, and criminal record checks.
            </span>
          </label>

          <label className="flex items-start gap-3 rounded-lg border border-border p-3 cursor-pointer hover:bg-muted/30 transition-colors">
            <Checkbox
              id="criminal"
              checked={data.noCriminalRecord}
              onCheckedChange={(c) => {
                const updated = { ...data, noCriminalRecord: !!c };
                onChange(updated);
                saveToSupabase(updated); // <-- added
              }}
              className="mt-0.5"
            />
            <span className="text-sm leading-relaxed text-foreground">
              I declare that I have no pending criminal cases or convictions, and I have not been involved in any fraudulent activities.
            </span>
          </label>

        </CardContent>
      </Card>

      <Card className="card-hover">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-4 w-4 text-primary" />
              </div>
              <CardTitle className="text-sm sm:text-base">References</CardTitle>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addRef} className="gap-1 text-xs">
              <Plus className="h-3.5 w-3.5" /> Add
            </Button>
          </div>
          <p className="text-xs text-muted-foreground pl-10">Provide at least one professional reference</p>
        </CardHeader>

        <CardContent className="space-y-3">
          {data.references.map((ref, idx) => (
            <div key={ref.id} className="space-y-3 rounded-xl border border-border bg-muted/20 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">Reference {idx + 1}</span>
                {data.references.length > 1 && (
                  <Button type="button" variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => removeRef(ref.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label className="text-xs text-muted-foreground">Full Name *</Label>
                  <Input value={ref.name} onChange={(e) => updateRef(ref.id, 'name', e.target.value)} placeholder="John Doe" className="mt-1" />
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Email *</Label>
                  <Input type="email" value={ref.email} onChange={(e) => updateRef(ref.id, 'email', e.target.value)} placeholder="john@company.com" className="mt-1" />
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Phone *</Label>
                  <Input type="tel" value={ref.phone} onChange={(e) => updateRef(ref.id, 'phone', e.target.value)} placeholder="+91 98765 43210" className="mt-1" />
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Relationship</Label>
                  <Input value={ref.relationship} onChange={(e) => updateRef(ref.id, 'relationship', e.target.value)} placeholder="e.g. Manager" className="mt-1" />
                </div>

                <div className="sm:col-span-2">
                  <Label className="text-xs text-muted-foreground">Company / Organization</Label>
                  <Input value={ref.company} onChange={(e) => updateRef(ref.id, 'company', e.target.value)} placeholder="Company name" className="mt-1" />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default BackgroundCheckStep;