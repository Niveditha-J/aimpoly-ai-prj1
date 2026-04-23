import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import FileUploadZone from '@/components/FileUploadZone';
import type { FinancialData, UploadedFile } from '@/types/verification';
import { uploadIdentityDocument } from '@/api/uploadIdentity';

interface Props {
  data: FinancialData;
  onChange: (data: FinancialData) => void;
}

const docs = [
  { key: 'bankStatement' as const, label: 'Bank Statement', desc: 'Last 6 months bank statement' },
  { key: 'salarySlip' as const, label: 'Salary Slip', desc: 'Latest 3 months salary slips' },
  { key: 'taxReturn' as const, label: 'Tax Return (ITR)', desc: 'Latest filed income tax return' },
];

const FinancialStep: React.FC<Props> = ({ data, onChange }) => {

  // 🔥 replace with real user id
  const userId = "USER_ID";

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Financial Verification</h2>
        <p className="mt-1 text-sm text-muted-foreground">Upload financial documents for verification</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {docs.map((d) => (
          <Card key={d.key} className="card-hover">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm sm:text-base">{d.label}</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="mb-3 text-xs text-muted-foreground">{d.desc}</p>

              <FileUploadZone
                file={data[d.key]}
                onUpload={async (f: UploadedFile) => {
                  if (!f.file) return;

                  const res = await uploadIdentityDocument(
                    f.file,
                    "financial_proof", // ✅ ONLY CHANGE
                    userId
                  );

                  onChange({
                    ...data,
                    [d.key]: {
                      ...f,
                      url: res.url,
                      path: res.path,
                    }
                  });
                }}
                onRemove={() =>
                  onChange({ ...data, [d.key]: undefined })
                }
              />

            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FinancialStep;