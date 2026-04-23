import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import FileUploadZone from '@/components/FileUploadZone';
import type { EducationEntry, UploadedFile } from '@/types/verification';

import { uploadIdentityDocument } from "@/api/uploadIdentity"; // reuse same upload API

interface Props {
  data: EducationEntry[];
  onChange: (data: EducationEntry[]) => void;
}

const levelMeta: Record<string, { boardLabel: string; docLabel: string; required: boolean }> = {
  '10th': { boardLabel: 'Board (e.g. CBSE, ICSE, State Board)', docLabel: '10th Marksheet', required: true },
  '12th / Diploma': { boardLabel: 'Board / University', docLabel: '12th Marksheet / Diploma Certificate', required: true },
  'Degree': { boardLabel: 'University', docLabel: 'Degree Certificate / Marksheet', required: false },
  'Post Graduation': { boardLabel: 'University', docLabel: 'PG Degree Certificate / Marksheet', required: false },
};

const EducationStep: React.FC<Props> = ({ data, onChange }) => {

  const uploadToSupabase = async (f: UploadedFile) => {
    try {

      const userId = "test-user";

      const file: File | undefined =
        (f as any)?.file ||
        (f as any)?.originalFile ||
        (f as any);

      if (!file) {
        console.error("No file found", f);
        return;
      }

      console.log("Uploading education document:", file.name);

      await uploadIdentityDocument(
        file,
        "education_certificate", // document type
        userId
      );

      console.log("Upload complete");

    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  const update = (id: string, patch: Partial<EducationEntry>) =>
    onChange(data.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Education Verification</h2>
        <p className="mt-1 text-sm text-muted-foreground">Fill in your educational qualifications for each level</p>
      </div>

      <div className="space-y-4">
        {data.map((entry) => {
          const meta = levelMeta[entry.level] ?? { boardLabel: 'Board / University', docLabel: 'Certificate', required: false };
          return (
            <Card key={entry.id} className="card-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-sm sm:text-base">{entry.level}</CardTitle>
                  <Badge
                    variant={meta.required ? 'default' : 'secondary'}
                    className={meta.required ? 'gradient-primary border-0 text-[10px]' : 'text-[10px]'}
                  >
                    {meta.required ? 'Required' : 'Optional'}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <Label className="text-xs text-muted-foreground">Institution / School Name</Label>
                    <Input
                      value={entry.institution}
                      onChange={(e) => update(entry.id, { institution: e.target.value })}
                      placeholder="Enter institution name"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label className="text-xs text-muted-foreground">{meta.boardLabel}</Label>
                    <Input
                      value={entry.board}
                      onChange={(e) => update(entry.id, { board: e.target.value })}
                      placeholder="e.g. CBSE"
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs text-muted-foreground">Year</Label>
                      <Input
                        value={entry.year}
                        onChange={(e) => update(entry.id, { year: e.target.value })}
                        placeholder="2023"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label className="text-xs text-muted-foreground">% / CGPA</Label>
                      <Input
                        value={entry.percentage}
                        onChange={(e) => update(entry.id, { percentage: e.target.value })}
                        placeholder="85%"
                        className="mt-1"
                      />
                    </div>
                  </div>

                </div>

                <div>
                  <Label className="mb-2 block text-xs text-muted-foreground">{meta.docLabel}</Label>

                  <FileUploadZone
                    file={entry.document}
                    onUpload={async (f: UploadedFile) => {

                      // NEW upload
                      await uploadToSupabase(f);

                      // OLD logic untouched
                      update(entry.id, { document: f });
                    }}
                    onRemove={() => update(entry.id, { document: undefined })}
                  />

                </div>

              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default EducationStep;