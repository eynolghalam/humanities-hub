import { useRef } from "react";
import { Paperclip, X, FileText, Image as ImageIcon, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

import { optimizeImage } from '@/lib/image-optimization';
import { fileMime, QA_MAX_FILES, QA_FILE_TYPES, type QAAttachment } from '@/lib/qa-attachment-rules';
export { parseAttachments } from '@/lib/qa-attachment-rules';

const BUCKET = 'qa-attachments';
const ACCEPT = Object.keys(QA_FILE_TYPES).map(ext => `.${ext}`).join(',');
export async function removeQAFiles(items: QAAttachment[]) {
  if (items.length) await supabase.storage.from(BUCKET).remove(items.map(a => a.path));
}
export async function uploadQAFiles(questionId: string, files: File[]): Promise<QAAttachment[]> {
  if (files.length > QA_MAX_FILES) throw new Error('حداکثر ۵ فایل قابل پیوست است');
  const out: QAAttachment[] = [];
  try {
    for (const original of files) {
      const mime = fileMime(original);
      const file = mime.startsWith('image/') ? await optimizeImage(original, 'question') : original;
      const contentType = mime.startsWith('image/') ? file.type : mime;
      const ext = mime.startsWith('image/') ? 'webp' : original.name.split('.').pop()?.toLowerCase();
      const path = `${questionId}/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType });
      if (error) throw new Error(`بارگذاری «${original.name}» انجام نشد`);
      out.push({ path, name: original.name.slice(0,255), type: contentType, size: file.size });
    }
    return out;
  } catch (error) {
    await removeQAFiles(out);
    throw error;
  }
}

export function FilePicker({ files, onChange }: { files: File[]; onChange: (f: File[]) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="space-y-2">
      <input
        ref={ref}
        type="file"
        multiple
        accept={ACCEPT}
        className="hidden"
        aria-label="پیوست فایل"
        onChange={e => {
          const picked = Array.from(e.target.files ?? []);
          e.target.value = "";
          try { picked.forEach(fileMime); } catch (error) { toast.error(error instanceof Error ? error.message : 'فایل معتبر انتخاب کنید'); return; }
          const next = [...files, ...picked].slice(0, QA_MAX_FILES);
          if (files.length + picked.length > QA_MAX_FILES) toast.error("حداکثر ۵ فایل قابل پیوست است");
          onChange(next);
        }}
      />
      <Button type="button" variant="outline" size="sm" className="gap-2" onClick={() => ref.current?.click()}>
        <Paperclip className="h-4 w-4" />پیوست عکس، PDF یا سند
      </Button>
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="inline-flex max-w-full items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs">
              <span className="truncate">{f.name}</span>
              <Button size="icon" variant="ghost" className="h-7 w-7" type="button" aria-label="حذف پیوست" onClick={() => onChange(files.filter((_, j) => j !== i))}><X className="h-3 w-3" /></Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function AttachmentList({ items }: { items: QAAttachment[] }) {
  if (items.length === 0) return null;
  const open = async (a: QAAttachment) => {
    // Open synchronously so mobile browsers do not block an async popup.
    const popup = window.open('about:blank', '_blank');
    if (popup) popup.opener = null;
    const { data } = await supabase.storage.from(BUCKET).createSignedUrl(a.path, 600);
    if (data?.signedUrl) {
      if (popup) popup.location.href = data.signedUrl;
      else window.location.assign(data.signedUrl);
    } else { popup?.close(); toast.error('دسترسی به فایل ممکن نشد'); }
  };
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {items.map(a => (
        <Button variant="outline" key={a.path} type="button" onClick={() => open(a)} className="inline-flex max-w-full items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-xs hover:bg-muted">
          {a.type.startsWith("image/") ? <ImageIcon className="h-3 w-3 shrink-0" /> : <FileText className="h-3 w-3 shrink-0" />}
          <span className="truncate">{a.name}</span>
          <Download className="h-3 w-3 shrink-0" />
        </Button>
      ))}
    </div>
  );
}
