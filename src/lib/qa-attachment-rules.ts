import { z } from 'zod';
export const QA_MAX_FILES = 5;
export const QA_MAX_BYTES = 10 * 1024 * 1024;
export const QA_FILE_TYPES: Record<string, string> = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp',
  pdf: 'application/pdf', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  txt: 'text/plain', xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};
export const attachmentSchema = z.object({
  path: z.string().regex(/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.[a-z0-9]+$/),
  name: z.string().min(1).max(255), type: z.string(), size: z.number().positive().max(QA_MAX_BYTES),
});
export type QAAttachment = z.infer<typeof attachmentSchema>;
export function parseAttachments(value: unknown): QAAttachment[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap(item => { const parsed = attachmentSchema.safeParse(item); return parsed.success ? [parsed.data] : []; });
}
export function fileMime(file: { name: string; type: string; size: number }): string {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const mime = QA_FILE_TYPES[ext];
  if (!mime || (file.type && file.type !== mime && file.type !== 'application/octet-stream')) throw new Error('فایل عکس JPG، PNG، WebP، PDF یا سند انتخاب کنید.');
  if (file.size <= 0 || file.size > QA_MAX_BYTES) throw new Error('حجم هر فایل باید بین صفر و ۱۰ مگابایت باشد.');
  return mime;
}
