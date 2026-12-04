import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpenCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { loadLastRead, type LastRead } from "@/lib/reading-position";

export function ContinueReading() {
  const { user, loading } = useAuth();
  const [last, setLast] = useState<LastRead | null>(null);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (loading) return;
    let alive = true;
    loadLastRead(user?.id ?? null).then(r => { if (alive) setLast(r); }).catch(() => {});
    return () => { alive = false; };
  }, [user?.id, loading]);
  if (!last || hidden) return null;
  return (
    <div className="mx-auto mt-6 max-w-6xl px-4" data-testid="continue-reading">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-primary/30 bg-primary/10 p-4 shadow-soft">
        <BookOpenCheck className="h-6 w-6 shrink-0 text-primary" />
        <div className="min-w-0">
          <div className="font-bold">میخوای مسیر آموزشی خودت رو ادامه بدی؟</div>
          <div className="truncate text-sm text-muted-foreground">
            آخرین صفحهٔ مطالعه‌شده: {last.title}{last.bookTitle ? ` — ${last.bookTitle}` : ""}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Link to="/lessons/$lessonId" params={{ lessonId: last.lessonId }}>
            <Button size="sm">ادامهٔ مطالعه</Button>
          </Link>
          <Button size="icon" variant="ghost" aria-label="بستن" onClick={() => setHidden(true)}><X className="h-4 w-4" /></Button>
        </div>
      </div>
    </div>
  );
}
