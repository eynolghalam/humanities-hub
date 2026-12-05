import { useEffect } from 'react';
import { loadReadingPosition, saveReadingPosition } from './reading-position';

export function useReadingPosition(userId: string | null, lessonId: string | undefined, ready: boolean, resume: boolean) {
  useEffect(() => {
    if (!ready || !lessonId) return;
    let cancelled = false;
    let active = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let ratio = 0;
    const measure = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      ratio = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
    };
    const save = () => {
      if (active) saveReadingPosition(userId, lessonId, ratio).catch(() => {});
    };
    const onScroll = () => {
      if (!active) return;
      measure();
      clearTimeout(timer);
      timer = setTimeout(save, 700);
    };
    const onHide = () => { if (document.visibilityState === 'hidden') save(); };
    const start = async () => {
      const previous = resume ? await loadReadingPosition(userId).catch(() => null) : null;
      await document.fonts.ready;
      if (cancelled) return;
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      if (cancelled) return;
      if (previous?.lessonId === lessonId) {
        window.scrollTo({ top: previous.scrollRatio * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' });
      }
      measure();
      active = true;
      save();
    };
    void start();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onHide);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      save();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [userId, lessonId, ready, resume]);
}
