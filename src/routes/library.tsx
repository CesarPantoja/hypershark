import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Lock, BookOpen } from "lucide-react";
import { AppShell, PageHeader } from "@/components/hs/AppShell";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { LIBRARY_DOCS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { useState } from "react";
export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "Resource Library — HyperShark" },
      {
        name: "description",
        content: "Your personalized collection of business assets and chapter rewards.",
      },
      { property: "og:title", content: "Resource Library — HyperShark" },
      {
        property: "og:description",
        content: "Thoughtful work, turned into useful business resources.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Library,
});
function Library() {
  const { tr, project } = useStore();
  const [preview, setPreview] = useState("");
  return (
    <AppShell>
      <PageHeader
        eyebrow={project.name}
        title={tr("Resource Library", "Biblioteca de recursos")}
        subtitle={tr("Your thinking, made tangible.", "Tus ideas, hechas tangibles.")}
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {LIBRARY_DOCS.map((d, i) => (
          <article
            key={d.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
          >
            <div className="surface-emerald relative flex h-40 items-center justify-center">
              <div className="absolute inset-4 rounded-xl border border-gold/20" />
              <span className="absolute top-7 left-7 font-display text-4xl text-gold/35">
                0{i + 1}
              </span>
              <FileText className="size-14 text-gold" strokeWidth={1} />
              <span className="eyebrow absolute right-7 bottom-6 text-champagne">HyperShark</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="eyebrow text-gold-deep">{d.chapter}</p>
              <h2 className="mt-3 font-display text-lg">{d.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
              {d.ready ? (
                <Button asChild variant="outline" className="mt-5 self-start">
                  <Link
                    to={d.id === "canvas" ? "/business" : "/report"}
                    {...(d.id === "canvas" ? { search: { tab: "canvas" } } : {})}
                  >
                    {tr("Open resource", "Abrir recurso")}
                    <ArrowRight />
                  </Link>
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  className="mt-5 self-start px-0"
                  onClick={() => setPreview(d.title)}
                >
                  <Lock />
                  {tr("Preview reward", "Ver recompensa")}
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-dashed border-gold/50 bg-gold-soft p-6">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="size-4 text-gold-deep" />
          {tr(
            "Resources are companions to action, not homework.",
            "Los recursos acompañan la acción, no son tareas.",
          )}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {tr(
            "The Nourish Opportunity Report is fully populated fictional demo content. Other chapter rewards are previews.",
            "El informe Nourish está completo con contenido ficticio. Las otras recompensas son vistas previas.",
          )}
        </p>
      </div>
      <Dialog open={Boolean(preview)} onOpenChange={(o) => !o && setPreview("")}>
        <DialogContent>
          <p className="eyebrow text-gold-deep">Chapter reward preview</p>
          <DialogTitle className="font-display text-2xl">{preview}</DialogTitle>
          <DialogDescription>
            This resource will bring together your decisions, open questions and a practical next
            step. The full generation experience is coming later; this prototype shows the
            Opportunity Report and editable Business Model Canvas.
          </DialogDescription>
          <Button asChild variant="gold">
            <Link to="/journey">
              Return to The Shark Journey
              <ArrowRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
