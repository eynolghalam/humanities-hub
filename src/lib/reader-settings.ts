import { useCallback, useEffect, useState, type CSSProperties } from "react";

export type ReaderFont = { id: string; label: string; family: string; css: string };

const fontCss = (id: string) => `/fonts/${id}/font.css`;

/** Ten highly legible Persian/Arabic reading fonts, each loaded with all its weights. */
export const READER_FONTS: ReaderFont[] = [
  { id: "default", label: "پیش‌فرض سایت", family: "inherit", css: "" },
  { id: "vazirmatn", label: "وزیرمتن", family: "Vazirmatn", css: fontCss("vazirmatn") },
  { id: "sahel", label: "ساحل", family: "Sahel", css: fontCss("sahel") },
  { id: "shabnam", label: "شبنم", family: "Shabnam", css: fontCss("shabnam") },
  { id: "samim", label: "صمیم", family: "Samim", css: fontCss("samim") },
  { id: "noto-naskh", label: "نوتو نسخ عربی", family: "Noto Naskh Arabic", css: fontCss("noto-naskh") },
  { id: "noto-sans", label: "نوتو سنس عربی", family: "Noto Sans Arabic", css: fontCss("noto-sans") },
  { id: "amiri", label: "امیری", family: "Amiri", css: fontCss("amiri") },
  { id: "scheherazade", label: "شهرزاد نو", family: "Scheherazade New", css: fontCss("scheherazade") },
  { id: "plex", label: "IBM Plex عربی", family: "IBM Plex Sans Arabic", css: fontCss("plex") },
  { id: "markazi", label: "مرکزی", family: "Markazi Text", css: fontCss("markazi") },
];

export const SIZE_MIN = 14;
export const SIZE_MAX = 30;
const KEY = "reader-settings";

export type ReaderSettings = { fontId: string; size: number };
const DEFAULTS: ReaderSettings = { fontId: "default", size: 18 };

export function normalizeReaderSettings(value: unknown): ReaderSettings {
  if (!value || typeof value !== "object") return { ...DEFAULTS };
  const candidate = value as Record<string, unknown>;
  return {
    fontId: typeof candidate['fontId'] === 'string' && READER_FONTS.some(f => f.id === candidate['fontId']) ? candidate['fontId'] : DEFAULTS.fontId,
    size: typeof candidate['size'] === 'number' && Number.isFinite(candidate['size']) ? Math.max(SIZE_MIN, Math.min(SIZE_MAX, candidate['size'])) : DEFAULTS.size,
  };
}

function ensureFontCss(font: ReaderFont | undefined) {
  if (!font?.css || typeof document === "undefined") return;
  const id = `reader-font-${font.id}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = font.css;
  document.head.appendChild(link);
}

export function useReaderSettings() {
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULTS);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setSettings(normalizeReaderSettings(JSON.parse(raw)));
    } catch { /* ignore */ }
  }, []);
  const font = READER_FONTS.find(f => f.id === settings.fontId) ?? READER_FONTS[0];
  useEffect(() => { ensureFontCss(font); }, [font]);
  const update = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings(prev => {
      const next = normalizeReaderSettings({ ...prev, ...patch });
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);
  const style = {
    '--reader-font': font && font.family !== 'inherit' ? `"${font.family}", var(--font-sans)` : 'var(--font-sans)',
    '--reader-size': `${settings.size}px`,
  } as CSSProperties;
  return { settings, update, style, preloadFont: (id: string) => ensureFontCss(READER_FONTS.find(f => f.id === id)) };
}
