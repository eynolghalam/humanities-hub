import { useRef } from "react";
import { Paperclip, X, FileText, Image as ImageIcon, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export type QAAttachment = { path: string; name: string; type: string; size: number };

const BUCKET = "qa-attachments";
export const QA_MAX_FILES = 5;
export const QA_MAX_BYTES = 10 * 1024 * 1024;
const ACCEPT = "image/*,application/pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx";

export function parseAttachments(v: unknown): QAAttachment[] {
  return Array.isArray(v) ? (v as QAAttachment[]).filter(a => a && typeof a.path === "string") : [];
}

export async function uploadQAFiles(questionId: string, files: File[]): Promise<QAAttachment[]> {
  const out: QAAttachment[] = [];
  for (const f of files) {
    const ext = f.name.includes(".") ? f.name.split(".").pop() : "bin";
    const path = `${questionId}/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from(BUCKET).upload(path, f, { contentType: f.type || undefined });
    if (error) throw new Error(`بارگذاری «${f.name}» انجام نشد`);
    out.push({ path, name: f.name, type: f.type, size: f.size });
  }
  return out;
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
          const big = picked.find(f => f.size > QA_MAX_BYTES);
          if (big) { toast.error(`حجم «${big.name}» بیشتر از ۱۰ مگابایت است`); return; }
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
              <button type="button" aria-label="حذف پیوست" onClick={() => onChange(files.filter((_, j) => j !== i))}><X className="h-3 w-3" /></button>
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
    const { data } = await supabase.storage.from(BUCKET).createSignedUrl(a.path, 600);
    if (data?.signedUrl) window.open(data.signedUrl, "_blank", "noopener");
    else toast.error("دسترسی به فایل ممکن نشد");
  };
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {items.map(a => (
        <button key={a.path} type="button" onClick={() => open(a)} className="inline-flex max-w-full items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-xs hover:bg-muted">
          {a.type.startsWith("image/") ? <ImageIcon className="h-3 w-3 shrink-0" /> : <FileText className="h-3 w-3 shrink-0" />}
          <span className="truncate">{a.name}</span>
          <Download className="h-3 w-3 shrink-0" />
        </button>
      ))}
    </div>
  );
}
