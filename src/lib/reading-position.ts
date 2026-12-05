import { supabase } from "@/integrations/supabase/client";
import { normalizeScrollRatio } from './reading-rules';

export type LastRead = { lessonId: string; title: string; bookTitle: string | null; scrollRatio: number };
const key = (userId: string | null) => `reading-position:${userId ?? 'guest'}`;

export async function saveReadingPosition(userId: string | null, lessonId: string, scrollRatio = 0) {
  const ratio = normalizeScrollRatio(scrollRatio);
  try { localStorage.setItem(key(userId), JSON.stringify({ lessonId, scrollRatio: ratio })); } catch { /* Storage can be unavailable. */ }
  if (!userId) return;
  const { error } = await supabase.from('user_reading_positions').upsert(
    { user_id: userId, lesson_id: lessonId, scroll_ratio: ratio, updated_at: new Date().toISOString() },
    { onConflict: 'user_id' },
  );
  if (error) throw error;
}

export async function loadReadingPosition(userId: string | null) {
  if (userId) {
    const { data, error } = await supabase.from('user_reading_positions').select('lesson_id,scroll_ratio').eq('user_id', userId).maybeSingle();
    if (error) throw error;
    if (data) return { lessonId: data.lesson_id, scrollRatio: normalizeScrollRatio(data.scroll_ratio) };
  }
  try {
    const raw = localStorage.getItem(key(userId));
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      if (typeof parsed['lessonId'] === 'string') return { lessonId: parsed['lessonId'], scrollRatio: normalizeScrollRatio(parsed['scrollRatio']) };
    }
    // Preserve the guest bookmark made by the earlier version, never another account's bookmark.
    if (!userId) {
      const legacy = localStorage.getItem('last-read-lesson');
      if (legacy) return { lessonId: legacy, scrollRatio: 0 };
    }
  } catch { /* Ignore invalid local storage. */ }
  // Existing learners have progress even before reading bookmarks were introduced.
  if (userId) {
    const { data } = await supabase.from('user_lesson_progress').select('lesson_id').eq('user_id', userId).order('updated_at', { ascending: false }).limit(1).maybeSingle();
    if (data) return { lessonId: data.lesson_id, scrollRatio: 0 };
  }
  return null;
}

export async function loadLastRead(userId: string | null): Promise<LastRead | null> {
  const position = await loadReadingPosition(userId);
  if (!position) return null;
  const { data: lesson } = await supabase.from('lessons').select('id,title,book_id').eq('id', position.lessonId).maybeSingle();
  if (!lesson) return null;
  const { data: book } = lesson.book_id
    ? await supabase.from('books').select('title').eq('id', lesson.book_id).maybeSingle()
    : { data: null };
  return { lessonId: lesson.id, title: lesson.title, bookTitle: book?.title ?? null, scrollRatio: position.scrollRatio };
}
