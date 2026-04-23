import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FileUploadZone from '@/components/FileUploadZone';
import type { IdentityData, UploadedFile } from '@/types/verification';

import { uploadIdentityDocument } from "@/api/uploadIdentity";

const docs = [
  { key: 'aadhaar' as const, label: 'Aadhaar Card', required: true, checks: ['Name match', 'DOB verification', 'Address extraction'] },
  { key: 'pan' as const, label: 'PAN Card', required: true, checks: ['Name match', 'PAN validation', 'Photo match'] },
  { key: 'passport' as const, label: 'Passport', required: false, checks: ['Name match', 'Validity check', 'Photo match'] },
  { key: 'voterId' as const, label: 'Voter ID', required: false, checks: ['Name match', 'Address verification'] },
  { key: 'drivingLicence' as const, label: 'Driving Licence', required: false, checks: ['Name match', 'Validity check'] },
];

interface Props {
  data: IdentityData;
  onChange: (data: IdentityData) => void;
}

const IdentityStep: React.FC<Props> = ({ data, onChange }) => {

  const uploadToSupabase = async (f: UploadedFile, docKey: string) => {
    try {
      const userId = "test-user";

      // extract actual File
      const file: File | undefined =
        (f as any)?.file ||
        (f as any)?.originalFile ||
        (f as any);

      if (!file) {
        console.error("❌ No file found in UploadedFile object", f);
        return;
      }

      console.log("🚀 Uploading to Supabase:", file.name);

      // 🔥 ACTUAL FIX happens inside this function
      const url = await uploadIdentityDocument(
        file,
        docKey,
        userId
      );

      console.log("✅ Upload complete:", url);

    } catch (err) {
      console.error("❌ Supabase upload failed:", err);
    }
  };

  return (
    <div className="space-y-5">

      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">
          Identity Verification
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Upload at least one primary ID document (Aadhaar or PAN required)
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">

        {docs.map((doc) => (

          <Card key={doc.key} className="card-hover overflow-hidden">

            <CardHeader className="pb-3">

              <div className="flex items-center justify-between">

                <CardTitle className="text-sm sm:text-base">
                  {doc.label}
                </CardTitle>

                <Badge
                  variant={doc.required ? 'default' : 'secondary'}
                  className={
                    doc.required
                      ? 'gradient-primary border-0 text-[10px]'
                      : 'text-[10px]'
                  }
                >
                  {doc.required ? 'Required' : 'Optional'}
                </Badge>

              </div>

              <CardDescription className="flex flex-wrap gap-1 pt-1">

                {doc.checks.map((c) => (

                  <span
                    key={c}
                    className="inline-flex items-center gap-1 rounded-md bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-secondary-foreground"
                  >
                    🤖 {c}
                  </span>

                ))}

              </CardDescription>

            </CardHeader>

            <CardContent>

              <FileUploadZone
                file={data[doc.key]}

                onUpload={async (f: UploadedFile) => {

                  // 🔥 Upload to Supabase
                  await uploadToSupabase(f, doc.key);

                  // 🧠 ORIGINAL LOGIC (UNCHANGED)
                  onChange({
                    ...data,
                    [doc.key]: f
                  });

                }}

                onRemove={() => {
                  const next = { ...data };
                  delete next[doc.key];
                  onChange(next);
                }}
              />

            </CardContent>

          </Card>

        ))}

      </div>

    </div>
  );
};

export default IdentityStep;