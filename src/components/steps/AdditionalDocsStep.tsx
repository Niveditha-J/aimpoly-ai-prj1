import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, FolderOpen } from 'lucide-react';
import FileUploadZone from '@/components/FileUploadZone';
import type { AdditionalDoc, UploadedFile } from '@/types/verification';

interface Props {
  data: AdditionalDoc[];
  onChange: (data: AdditionalDoc[]) => void;
}

const AdditionalDocsStep: React.FC<Props> = ({ data, onChange }) => {
  const add = () => onChange([...data, { id: crypto.randomUUID(), label: '' }]);
  const remove = (id: string) => onChange(data.filter((d) => d.id !== id));
  const update = (id: string, patch: Partial<AdditionalDoc>) => onChange(data.map((d) => (d.id === id ? { ...d, ...patch } : d)));

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">Additional Documents</h2>
          <p className="mt-1 text-sm text-muted-foreground">Upload any additional documents required</p>
        </div>
        <Button size="sm" variant="outline" onClick={add} className="shrink-0 gap-1"><Plus className="h-4 w-4" />Add</Button>
      </div>

      {data.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <FolderOpen className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No additional documents added</p>
            <Button size="sm" variant="outline" onClick={add} className="gap-1"><Plus className="h-4 w-4" />Add Document</Button>
          </CardContent>
        </Card>
      )}

      {data.map((doc) => (
        <Card key={doc.id} className="card-hover">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm sm:text-base">Document</CardTitle>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => remove(doc.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-xs text-muted-foreground">Document Label</Label>
              <Input value={doc.label} onChange={(e) => update(doc.id, { label: e.target.value })} placeholder="e.g. Police Clearance Certificate" className="mt-1" />
            </div>
            <FileUploadZone file={doc.file} onUpload={(f: UploadedFile) => update(doc.id, { file: f })} onRemove={() => update(doc.id, { file: undefined })} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default AdditionalDocsStep;
