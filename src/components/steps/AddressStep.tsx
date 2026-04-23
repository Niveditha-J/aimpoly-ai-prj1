import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import FileUploadZone from '@/components/FileUploadZone';
import type { AddressData, UploadedFile } from '@/types/verification';

import { uploadIdentityDocument } from "@/api/uploadIdentity"; // reuse same function

interface Props {
  data: AddressData;
  onChange: (data: AddressData) => void;
}

const AddressStep: React.FC<Props> = ({ data, onChange }) => {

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

      console.log("Uploading address proof:", file.name);

      await uploadIdentityDocument(
        file,
        "address-proof", // doc type
        userId
      );

      console.log("Upload complete");

    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  const update = (patch: Partial<AddressData>) => {
    const next = { ...data, ...patch };
    if (next.sameAsCurrent) {
      next.permanentAddress = next.currentAddress;
      next.permanentCity = next.currentCity;
      next.permanentState = next.currentState;
      next.permanentPincode = next.currentPincode;
    }
    onChange(next);
  };

  const fields = (prefix: 'current' | 'permanent') => (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Label className="text-xs text-muted-foreground">Full Address</Label>
        <Input value={data[`${prefix}Address`]} onChange={(e) => update({ [`${prefix}Address`]: e.target.value } as any)} placeholder="Street, Building, Area" className="mt-1" />
      </div>
      <div>
        <Label className="text-xs text-muted-foreground">City</Label>
        <Input value={data[`${prefix}City`]} onChange={(e) => update({ [`${prefix}City`]: e.target.value } as any)} className="mt-1" />
      </div>
      <div>
        <Label className="text-xs text-muted-foreground">State</Label>
        <Input value={data[`${prefix}State`]} onChange={(e) => update({ [`${prefix}State`]: e.target.value } as any)} className="mt-1" />
      </div>
      <div>
        <Label className="text-xs text-muted-foreground">Pincode</Label>
        <Input value={data[`${prefix}Pincode`]} onChange={(e) => update({ [`${prefix}Pincode`]: e.target.value } as any)} className="mt-1" />
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Address Verification</h2>
        <p className="mt-1 text-sm text-muted-foreground">Provide current and permanent address details</p>
      </div>

      <Card className="card-hover">
        <CardHeader className="pb-3"><CardTitle className="text-sm sm:text-base">Current Address</CardTitle></CardHeader>
        <CardContent>{fields('current')}</CardContent>
      </Card>

      <div className="flex items-center gap-2 px-1">
        <Checkbox id="same" checked={data.sameAsCurrent} onCheckedChange={(c) => update({ sameAsCurrent: !!c })} />
        <Label htmlFor="same" className="text-sm cursor-pointer">Permanent address is same as current</Label>
      </div>

      {!data.sameAsCurrent && (
        <Card className="card-hover">
          <CardHeader className="pb-3"><CardTitle className="text-sm sm:text-base">Permanent Address</CardTitle></CardHeader>
          <CardContent>{fields('permanent')}</CardContent>
        </Card>
      )}

      <Card className="card-hover">
        <CardHeader className="pb-3"><CardTitle className="text-sm sm:text-base">Address Proof</CardTitle></CardHeader>
        <CardContent>
          <p className="mb-3 text-xs text-muted-foreground">Upload utility bill, bank statement, or rent agreement</p>

          <FileUploadZone
            file={data.addressProof}

            onUpload={async (f: UploadedFile) => {

              // NEW: actual upload
              await uploadToSupabase(f);

              // OLD logic untouched
              update({ addressProof: f });
            }}

            onRemove={() => update({ addressProof: undefined })}
          />

        </CardContent>
      </Card>
    </div>
  );
};

export default AddressStep;