import React, { useCallback, useRef, useState } from 'react';
import { Upload, X, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { UploadedFile } from '@/types/verification';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface FileUploadZoneProps {
  file?: UploadedFile;
  onUpload: (file: UploadedFile) => void;
  onRemove: () => void;
  accept?: string;
  label?: string;
}

const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  file,
  onUpload,
  onRemove,
  accept,
  label
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((f: File) => {
    if (f.size > 10 * 1024 * 1024) {
      toast({ title: 'File too large', description: 'Max 10MB allowed', variant: 'destructive' });
      return;
    }

    onUpload({
      id: crypto.randomUUID(),
      name: f.name,
      size: f.size,
      type: f.type,
      file: f, // ✅ critical
    });

    toast({ title: 'File uploaded', description: f.name });
  }, [onUpload]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const onChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
    e.target.value = '';
  }, [handleFile]);

  if (file) {
    return (
      <div className="flex items-center gap-3 rounded-xl border p-3">
        <CheckCircle className="h-4 w-4 text-primary" />
        <div className="flex-1">
          <p className="text-sm">{file.name}</p>
          <p className="text-xs text-muted-foreground">
            {(file.size / 1024).toFixed(1)} KB
          </p>
        </div>
        <Button size="icon" variant="ghost" onClick={onRemove}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      className={cn(
        'border-2 border-dashed p-5 text-center cursor-pointer',
        isDragging ? 'border-primary bg-primary/5' : 'border-border'
      )}
    >
      <Upload className="mx-auto mb-2" />
      <p>{label || 'Upload file'}</p>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={onChange}
        accept={accept || '.pdf,.jpg,.png'}
      />
    </div>
  );
};

export default FileUploadZone;