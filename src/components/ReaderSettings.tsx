import { Type, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { READER_FONTS, SIZE_MAX, SIZE_MIN, type ReaderSettings as RS } from "@/lib/reader-settings";

export function ReaderSettingsButton({ settings, update, preloadFont }: {
  settings: RS;
  update: (p: Partial<RS>) => void;
  preloadFont: (id: string) => void;
}) {
  return (
    <Popover onOpenChange={o => { if (o) READER_FONTS.forEach(f => preloadFont(f.id)); }}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2"><Type className="h-4 w-4" />قلم و اندازه</Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <div className="mb-2 text-sm font-semibold">اندازهٔ متن: {settings.size.toLocaleString("fa-IR")}</div>
        <div className="mb-4 flex items-center gap-2">
          <Button size="icon" variant="ghost" aria-label="کوچک‌تر" onClick={() => update({ size: settings.size - 1 })}><Minus className="h-4 w-4" /></Button>
          <Slider min={SIZE_MIN} max={SIZE_MAX} step={1} value={[settings.size]} onValueChange={v => update({ size: v[0] ?? settings.size })} />
          <Button size="icon" variant="ghost" aria-label="بزرگ‌تر" onClick={() => update({ size: settings.size + 1 })}><Plus className="h-4 w-4" /></Button>
        </div>
        <div className="mb-2 text-sm font-semibold">قلم</div>
        <div className="grid max-h-64 grid-cols-1 gap-1 overflow-y-auto">
          {READER_FONTS.map(f => (
            <button
              key={f.id}
              type="button"
              onClick={() => update({ fontId: f.id })}
              className={`rounded-lg border px-3 py-2 text-start text-base ${settings.fontId === f.id ? "border-primary bg-primary/10" : "border-border hover:bg-muted"}`}
              style={f.family !== "inherit" ? { fontFamily: `"${f.family}"` } : undefined}
            >
              {f.label} — بسم الله الرحمن الرحیم
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
