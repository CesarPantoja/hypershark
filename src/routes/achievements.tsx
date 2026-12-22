import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { AppShell, PageHeader } from "@/components/hs/AppShell";
import { Medallion } from "@/components/hs/Medallion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ACHIEVEMENTS } from "@/lib/data";
import { useStore } from "@/lib/store";
export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — HyperShark" },
      {
        name: "description",
        content: "A collection celebrating curiosity, evidence and thoughtful decisions.",
      },
      { property: "og:title", content: "Achievements — HyperShark" },
      { property: "og:description", content: "Your discoveries deserve to be remembered." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Achievements,
});
function Achievements() {
  const { project, tr } = useStore();
  const [selected, setSelected] = useState("");
  const a = ACHIEVEMENTS.find((x) => x.id === selected);
  const earned = a ? project.earned[a.id] : undefined;
  return (
    <AppShell>
      <PageHeader
        eyebrow={tr("Your collection", "Tu colección")}
        title={tr(
          "Small discoveries. Lasting confidence.",
          "Pequeños descubrimientos. Confianza duradera.",
        )}
        subtitle={tr(
          "Every medallion tells the story of a decision.",
          "Cada medallón cuenta la historia de una decisión.",
        )}
      />
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-gold-soft px-6 py-4">
        <p className="text-sm">
          <strong className="font-display text-xl">{Object.keys(project.earned).length}</strong> /
          10 {tr("discoveries collected", "descubrimientos reunidos")}
        </p>
        <p className="text-xs text-muted-foreground">
          {tr(
            "No rankings. No streaks. Your journey, your pace.",
            "Sin rankings ni rachas. Tu camino, a tu ritmo.",
          )}
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {ACHIEVEMENTS.map((item) => {
          const isEarned = Boolean(project.earned[item.id]);
          return (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-lift"
            >
              <span className="eyebrow mb-5 text-gold-deep">{item.rarity}</span>
              <Medallion glyph={item.glyph} size={112} locked={!isEarned} />
              <h2 className="mt-6 font-display text-lg">{item.name}</h2>
              <p className="mt-2 min-h-10 text-sm text-muted-foreground">{item.description}</p>
              <span className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-gold-deep">
                {isEarned ? (
                  tr("View discovery", "Ver descubrimiento")
                ) : (
                  <>
                    <Lock className="size-3" />
                    {tr("Yet to discover", "Por descubrir")}
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>
      <Dialog open={Boolean(a)} onOpenChange={(o) => !o && setSelected("")}>
        <DialogContent className="sm:max-w-lg">
          <p className="eyebrow text-center text-gold-deep">
            {a?.rarity} · {earned ? "Earned" : "Not yet earned"}
          </p>
          <Medallion
            glyph={a?.glyph ?? "gem"}
            size={144}
            locked={!earned}
            animate={Boolean(earned)}
            className="mx-auto mt-3"
          />
          <DialogTitle className="text-center font-display text-2xl">{a?.name}</DialogTitle>
          <DialogDescription className="text-center font-serif text-xl italic">
            {a?.description}
          </DialogDescription>
          <div className="rounded-xl bg-ivory p-5">
            <h3 className="eyebrow text-gold-deep">
              {earned ? "Why you earned it" : "How it is earned"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed">{a?.reason}</p>
            {earned && (
              <>
                <p className="mt-3 text-xs text-muted-foreground">
                  Date earned: {earned} · Fictional demo achievement
                </p>
                <h3 className="eyebrow mt-5 text-gold-deep">Related discovery</h3>
                <p className="mt-2 font-serif text-xl italic">{a?.discovery}</p>
              </>
            )}
          </div>
          {earned && (
            <Button asChild variant="gold">
              <Link to="/library">
                {a?.resource}
                <ArrowRight />
              </Link>
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
