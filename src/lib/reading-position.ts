import { supabase } from "@/integrations/supabase/client";

const LOCAL_KEY = "last-read-lesson";

export type LastRead = { lessonId: string; title: string; bookTitle: string | null };

export async function saveReadingPosition(userId: string | null, lessonId: string) {
  try { localStorage.setItem(LOCAL_KEY, lessonId); } catch { /* ignore */ }
  if (!userId) return;
  await supabase.from("user_reading_positions").upsert(
    { user_id: userId, lesson_id: lessonId, updated_at: new Date().toISOString() },
    { onConflict: "user_id" },
  );
}

export async function loadLastRead(userId: string | null): Promise<LastRead | null> {
  let lessonId: string | null = null;
  if (userId) {
    const { data } = await supabase.from("user_reading_positions").select("lesson_id").eq("user_id", userId).maybeSingle();
    lessonId = data?.lesson_id ?? null;
  }
  if (!lessonId) {
    try { lessonId = localStorage.getItem(LOCAL_KEY); } catch { lessonId = null; }
  }
  if (!lessonId) return null;
  const { data: lesson } = await supabase.from("lessons").select("id,title,book_id").eq("id", lessonId).maybeSingle();
  if (!lesson) return null;
  const { data: book } = lesson.book_id
    ? await supabase.from("books").select("title").eq("id", lesson.book_id).maybeSingle()
    : { data: null };
  return { lessonId: lesson.id, title: lesson.title, bookTitle: book?.title ?? null };
}
