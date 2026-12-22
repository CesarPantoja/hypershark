import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Clock,
  Compass,
  Gift,
  Lock,
  Mountain,
  Plus,
  Minus,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppShell, PageHeader } from "@/components/hs/AppShell";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CHAPTERS, FUTURE_DESTINATIONS, chapterStatus } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "The Shark Journey — HyperShark" },
      {
        name: "description",
        content: "Discover, Assemble, Imagine, Create: your four-chapter founder adventure.",
      },
      { property: "og:title", content: "The Shark Journey — HyperShark" },
      {
        property: "og:description",
        content: "A thoughtful path from idea to actionable business concept.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Journey,
});
function Journey() {
  const { project, tr } = useStore();
  const [selected, setSelected] = useState<string | null>(null);
  const chapter = CHAPTERS.find((c) => c.id === selected);
  const index = CHAPTERS.findIndex((c) => c.id === selected);
  const status = chapterStatus(project, index);
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ z: 1, x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left,
        y = e.clientY - rect.top;
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
      setView((v) => {
        const z = Math.max(1, Math.min(2.5, v.z * Math.exp(-dy * 0.0015)));
        const k = z / v.z;
        return { z, x: x - (x - v.x) * k, y: y - (y - v.y) * k };
      });
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  const zoom = (factor: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setView((v) => {
      const z = Math.max(1, Math.min(2.5, v.z * factor)),
        k = z / v.z;
      return {
        z,
        x: r.width / 2 - (r.width / 2 - v.x) * k,
        y: r.height / 2 - (r.height / 2 - v.y) * k,
      };
    });
  };
  return (
    <AppShell>
      <PageHeader
        eyebrow={project.name}
        title="The Shark Journey"
        subtitle={tr(
          "Not a course to complete. A business to create.",
          "No es un curso que terminar. Es un negocio que crear.",
        )}
      />
      <div
        ref={ref}
        className="surface-emerald relative h-[510px] touch-none overflow-hidden rounded-[20px] border border-gold/30 sm:h-[540px]"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          drag.current = { x: e.clientX, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x,
            dy = e.clientY - drag.current.y;
          drag.current = { x: e.clientX, y: e.clientY };
          setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }));
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <div className="absolute top-6 left-6 z-10">
          <p className="eyebrow text-gold">Your founder adventure</p>
          <p className="mt-2 text-xs text-champagne">
            One idea. Four chapters. Your own direction.
          </p>
        </div>
        <div className="absolute top-6 right-6 z-10 flex gap-1">
          <Button
            variant="outline-gold"
            size="icon-sm"
            aria-label="Zoom in"
            onClick={() => zoom(1.2)}
          >
            <Plus />
          </Button>
          <Button
            variant="outline-gold"
            size="icon-sm"
            aria-label="Zoom out"
            onClick={() => zoom(1 / 1.2)}
          >
            <Minus />
          </Button>
          <Button
            variant="outline-gold"
            size="icon-sm"
            aria-label="Reset map view"
            onClick={() => setView({ z: 1, x: 0, y: 0 })}
          >
            <RotateCcw />
          </Button>
        </div>
        <div
          className="absolute inset-0 origin-top-left"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.z})` }}
        >
          <svg
            viewBox="0 0 1000 540"
            preserveAspectRatio="none"
            className="absolute size-full"
            aria-hidden
          >
            <defs>
              <pattern id="grid" width="35" height="35" patternUnits="userSpaceOnUse">
                <path
                  d="M35 0H0V35"
                  fill="none"
                  stroke="var(--champagne)"
                  strokeWidth=".5"
                  opacity=".09"
                />
              </pattern>
            </defs>
            <rect width="1000" height="540" fill="url(#grid)" />
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M-100 ${150 + i * 28} Q170 ${35 + i * 35} 340 ${160 + i * 25} T760 ${150 + i * 25} T1200 ${100 + i * 30}`}
                fill="none"
                stroke="var(--champagne)"
                strokeWidth=".7"
                opacity=".14"
              />
            ))}
            <path
              d="M130 360 C190 200 280 175 370 235 S560 400 620 340 S690 160 850 170"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2"
              strokeDasharray="5 8"
            />
            <circle cx="130" cy="360" r="58" fill="none" stroke="var(--gold)" opacity=".2" />
            <circle cx="370" cy="235" r="60" fill="none" stroke="var(--gold)" opacity=".3" />
          </svg>
          {CHAPTERS.map((c, i) => {
            const s = chapterStatus(project, i);
            const positions = [
              { left: "13%", top: "63%" },
              { left: "37%", top: "40%" },
              { left: "62%", top: "61%" },
              { left: "85%", top: "27%" },
            ];
            return (
              <button
                key={c.id}
                onClick={() => setSelected(c.id)}
                style={positions[i]}
                className="absolute flex -translate-x-1/2 flex-col items-center gap-3"
              >
                <span
                  className={cn(
                    "flex size-14 items-center justify-center rounded-full border font-display text-lg shadow-lift sm:size-20",
                    s === "completed"
                      ? "border-gold bg-gold text-emerald-deep"
                      : s === "current"
                        ? "border-gold bg-emerald text-gold ring-8 ring-gold/15"
                        : "border-champagne/40 bg-emerald-deep text-champagne",
                  )}
                >
                  {s === "completed" ? <Check className="size-7" /> : c.number}
                </span>
                <span className="font-display text-sm sm:text-lg">{c.title}</span>
                <span className="eyebrow text-[9px] text-champagne">
                  {s === "completed" ? "Revisit" : s === "current" ? "Continue" : "Preview"}
                </span>
              </button>
            );
          })}
          <Compass className="absolute right-6 bottom-12 size-12 text-gold/50" strokeWidth={0.8} />
          <Mountain
            className="absolute top-[30%] left-[9%] size-14 text-champagne/25"
            strokeWidth={0.7}
          />
        </div>
        <p className="absolute bottom-5 left-6 text-[10px] text-champagne">
          Scroll or pinch to zoom · Drag to explore · Select a chapter
        </p>
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setSelected(c.id)}
            className="flex gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition hover:border-gold/60"
          >
            <span className="font-display text-3xl text-gold-deep">{c.number}</span>
            <div>
              <h2 className="font-display text-lg">{c.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{c.objective}</p>
              <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-gold-deep">
                {chapterStatus(project, i) === "completed" ? (
                  <Check className="size-3" />
                ) : (
                  <Clock className="size-3" />
                )}
                {chapterStatus(project, i) === "completed"
                  ? "Completed — revisit"
                  : chapterStatus(project, i) === "current"
                    ? "In progress — continue"
                    : "Upcoming — preview"}
              </p>
            </div>
          </button>
        ))}
      </div>
      <section className="mt-8 rounded-2xl border border-dashed border-border p-6">
        <p className="eyebrow text-gold-deep">Beyond the first four chapters</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {FUTURE_DESTINATIONS.map((d) => (
            <span
              key={d}
              className="flex items-center gap-2 rounded-full border border-border bg-ivory px-4 py-2 text-xs"
            >
              <Lock className="size-3" />
              {d} · Coming later
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Finishing these chapters builds a business concept. It does not mean customer demand has
          been validated.
        </p>
      </section>
      <Dialog open={Boolean(chapter)} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
          <p className="eyebrow text-gold-deep">
            Chapter {chapter?.number} ·{" "}
            {status === "completed"
              ? "Completed"
              : status === "current"
                ? "In progress"
                : "Upcoming preview"}
          </p>
          <DialogTitle className="font-display text-3xl">{chapter?.title}</DialogTitle>
          <DialogDescription className="font-serif text-2xl italic">
            {chapter?.objective}
          </DialogDescription>
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="size-3" />
            {chapter?.duration}
          </p>
          <h3 className="eyebrow mt-3 text-gold-deep">Main quests</h3>
          <ol className="grid gap-2 sm:grid-cols-2">
            {chapter?.activities.map((a, i) => (
              <li key={a} className="flex gap-3 rounded-lg bg-ivory p-3 text-sm">
                <span className="text-gold-deep">{i + 1}.</span>
                {a}
              </li>
            ))}
          </ol>
          <h3 className="eyebrow mt-3 text-gold-deep">Optional side quests</h3>
          {chapter?.sideQuests.map((s) => (
            <p key={s} className="text-sm">
              ◇ {s}
            </p>
          ))}
          <div className="rounded-xl border border-gold/40 bg-gold-soft p-4">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Gift className="size-4 text-gold-deep" />
              {chapter?.reward}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Unlockable resources: {chapter?.unlocks.join(" · ")}
            </p>
          </div>
          <Button asChild variant="gold">
            <Link to={chapter?.id === "create" ? "/business" : "/mentor"}>
              {status === "completed"
                ? "Revisit chapter"
                : status === "current"
                  ? "Continue chapter"
                  : "Try a guided conversation"}
              <ArrowRight />
            </Link>
          </Button>
          {status === "upcoming" && (
            <p className="text-xs text-muted-foreground">
              <Sparkles className="mr-1 inline size-3" />
              This chapter is a preview. The guided prototype is available through AI Mentor.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
