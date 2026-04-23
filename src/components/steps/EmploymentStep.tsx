import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import FileUploadZone from '@/components/FileUploadZone';
import type { EmploymentEntry, UploadedFile } from '@/types/verification';
import { uploadIdentityDocument } from '@/api/uploadIdentity';

interface Props {
  data: EmploymentEntry[];
  onChange: (data: EmploymentEntry[]) => void;
}

const EmploymentStep: React.FC<Props> = ({ data, onChange }) => {

  const update = (id: string, patch: Partial<EmploymentEntry>) =>
    onChange(data.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const add = () =>
    onChange([
      ...data,
      { id: crypto.randomUUID(), company: '', designation: '', fromDate: '', toDate: '' }
    ]);

  const remove = (id: string) =>
    onChange(data.filter((e) => e.id !== id));

  // 🔥 Replace this with actual logged-in user ID
  const userId = "USER_ID";

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">
            Employment Verification
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Add your previous employment details
          </p>
        </div>

        <Button size="sm" variant="outline" onClick={add} className="shrink-0 gap-1">
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>

      {data.map((entry, i) => (
        <Card key={entry.id} className="card-hover">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm sm:text-base">
                Employer {i + 1}
              </CardTitle>

              {data.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => remove(entry.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent className="space-y-3">

            {/* Form Fields */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label className="text-xs text-muted-foreground">Company Name</Label>
                <Input
                  value={entry.company}
                  onChange={(e) =>
                    update(entry.id, { company: e.target.value })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label className="text-xs text-muted-foreground">Designation</Label>
                <Input
                  value={entry.designation}
                  onChange={(e) =>
                    update(entry.id, { designation: e.target.value })
                  }
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-muted-foreground">From</Label>
                  <Input
                    type="month"
                    value={entry.fromDate}
                    onChange={(e) =>
                      update(entry.id, { fromDate: e.target.value })
                    }
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">To</Label>
                  <Input
                    type="month"
                    value={entry.toDate}
                    onChange={(e) =>
                      update(entry.id, { toDate: e.target.value })
                    }
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            {/* File Uploads */}
            <div className="grid gap-3 sm:grid-cols-3">

              {/* Offer Letter */}
              <div>
                <Label className="mb-2 block text-xs text-muted-foreground">
                  Offer Letter
                </Label>
                <FileUploadZone
                  file={entry.offerLetter}
                  onUpload={async (f: UploadedFile) => {
                    if (!f.file) return;

                    const res = await uploadIdentityDocument(
                      f.file,
                      "employment_proof",
                      userId
                    );

                    update(entry.id, {
                      offerLetter: {
                        ...f,
                        url: res.url,
                        path: res.path,
                      }
                    });
                  }}
                  onRemove={() =>
                    update(entry.id, { offerLetter: undefined })
                  }
                />
              </div>

              {/* Experience Letter */}
              <div>
                <Label className="mb-2 block text-xs text-muted-foreground">
                  Experience Letter
                </Label>
                <FileUploadZone
                  file={entry.experienceLetter}
                  onUpload={async (f: UploadedFile) => {
                    if (!f.file) return;

                    const res = await uploadIdentityDocument(
                      f.file,
                      "employment_proof",
                      userId
                    );

                    update(entry.id, {
                      experienceLetter: {
                        ...f,
                        url: res.url,
                        path: res.path,
                      }
                    });
                  }}
                  onRemove={() =>
                    update(entry.id, { experienceLetter: undefined })
                  }
                />
              </div>

              {/* Payslip */}
              <div>
                <Label className="mb-2 block text-xs text-muted-foreground">
                  Payslip
                </Label>
                <FileUploadZone
                  file={entry.payslip}
                  onUpload={async (f: UploadedFile) => {
                    if (!f.file) return;

                    const res = await uploadIdentityDocument(
                      f.file,
                      "employment_proof",
                      userId
                    );

                    update(entry.id, {
                      payslip: {
                        ...f,
                        url: res.url,
                        path: res.path,
                      }
                    });
                  }}
                  onRemove={() =>
                    update(entry.id, { payslip: undefined })
                  }
                />
              </div>

            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default EmploymentStep;