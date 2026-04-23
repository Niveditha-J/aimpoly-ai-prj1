import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import FileUploadZone from '@/components/FileUploadZone';
import type { PhotoData, UploadedFile } from '@/types/verification';
import { uploadIdentityDocument } from '@/api/uploadIdentity';

interface Props {
  data: PhotoData;
  onChange: (data: PhotoData) => void;
}

const guidelines = [
  'Recent passport-size photograph',
  'Face clearly visible, white/light background',
  'No sunglasses, hats, or face coverings',
  'JPEG or PNG format, minimum 200×200px',
];

const PhotoStep: React.FC<Props> = ({ data, onChange }) => {

  // 🔥 replace with real user id
  const userId = "USER_ID";

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Photo Verification</h2>
        <p className="mt-1 text-sm text-muted-foreground">Upload a clear, recent passport-size photograph</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">

        {/* Upload */}
        <Card className="card-hover">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm sm:text-base">Upload Photo</CardTitle>
          </CardHeader>

          <CardContent>
            <FileUploadZone
              file={data.photo}
              accept=".jpg,.jpeg,.png"
              label="Drag & drop your photo"
              onUpload={async (f: UploadedFile) => {
                if (!f.file) return;

                const res = await uploadIdentityDocument(
                  f.file,
                  "photo_proof", // ✅ ONLY ADDITION
                  userId
                );

                onChange({
                  photo: {
                    ...f,
                    url: res.url,
                    path: res.path,
                  }
                });
              }}
              onRemove={() => onChange({ photo: undefined })}
            />
          </CardContent>
        </Card>

        {/* Guidelines */}
        <Card className="card-hover">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm sm:text-base">Photo Guidelines</CardTitle>
          </CardHeader>

          <CardContent>
            <ul className="space-y-2.5">
              {guidelines.map((g) => (
                <li key={g} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-2.5 w-2.5 text-primary" />
                  </span>
                  {g}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default PhotoStep;