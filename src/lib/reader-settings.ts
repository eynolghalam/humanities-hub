import { useCallback, useEffect, useState } from "react";

export type ReaderFont = { id: string; label: string; family: string; css: string };

const GF = (q: string) => `https://fonts.googleapis.com/css2?${q}&display=swap`;
const GH = (path: string) => `https://cdn.jsdelivr.net/gh/rastikerdar/${path}`;

/** Ten highly legible Persian/Arabic reading fonts, each loaded with all its weights. */
export const READER_FONTS: ReaderFont[] = [
  { id: "default", label: "پیش‌فرض سایت", family: "inherit", css: "" },
  { id: "vazirmatn", label: "وزیرمتن", family: "Vazirmatn", css: GH("vazirmatn@v33.003/Vazirmatn-font-face.css") },
  { id: "sahel", label: "ساحل", family: "Sahel", css: GH("sahel-font@v3.4.0/dist/font-face.css") },
  { id: "shabnam", label: "شبنم", family: "Shabnam", css: GH("shabnam-font@v5.0.1/dist/font-face.css") },
  { id: "samim", label: "صمیم", family: "Samim", css: GH("samim-font@v4.0.5/dist/font-face.css") },
  { id: "noto-naskh", label: "نوتو نسخ عربی", family: "Noto Naskh Arabic", css: GF("family=Noto+Naskh+Arabic:wght@400..700") },
  { id: "noto-sans", label: "نوتو سنس عربی", family: "Noto Sans Arabic", css: GF("family=Noto+Sans+Arabic:wght@100..900") },
  { id: "amiri", label: "امیری", family: "Amiri", css: GF("family=Amiri:ital,wght@0,400;0,700;1,400;1,700") },
  { id: "scheherazade", label: "شهرزاد نو", family: "Scheherazade New", css: GF("family=Scheherazade+New:wght@400;500;600;700") },
  { id: "plex", label: "IBM Plex عربی", family: "IBM Plex Sans Arabic", css: GF("family=IBM+Plex+Sans+Arabic:wght@100;200;300;400;500;600;700") },
  { id: "markazi", label: "مرکزی", family: "Markazi Text", css: GF("family=Markazi+Text:wght@400..700") },
];

export const SIZE_MIN = 14;
export const SIZE_MAX = 30;
const KEY = "reader-settings";

export type ReaderSettings = { fontId: string; size: number };
const DEFAULTS: ReaderSettings = { fontId: "default", size: 18 };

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
      if (raw) setSettings({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<ReaderSettings>) });
    } catch { /* ignore */ }
  }, []);
  const font = READER_FONTS.find(f => f.id === settings.fontId) ?? READER_FONTS[0];
  useEffect(() => { ensureFontCss(font); }, [font]);
  const update = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings(prev => {
      const next = { ...prev, ...patch };
      next.size = Math.min(SIZE_MAX, Math.max(SIZE_MIN, next.size));
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);
  const style = {
    fontFamily: font && font.family !== "inherit" ? `"${font.family}", var(--font-sans, sans-serif)` : undefined,
    fontSize: `${settings.size}px`,
  };
  return { settings, update, style, preloadFont: (id: string) => ensureFontCss(READER_FONTS.find(f => f.id === id)) };
}
