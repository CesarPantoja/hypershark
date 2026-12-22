import { createFileRoute, Link } from "@tanstack/react-router";
import { Printer, ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/hs/AppShell";
import { Wordmark } from "@/components/hs/Wordmark";
import { StatusBadge } from "@/components/hs/StatusBadge";
import { Button } from "@/components/ui/button";
import { OPPORTUNITY_REPORT } from "@/lib/data";
import { useStore } from "@/lib/store";
export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Nourish Opportunity Report — HyperShark" },
      {
        name: "description",
        content:
          "A fictional opportunity report: customer hypothesis, risks and a practical first experiment.",
      },
      { property: "og:title", content: "Nourish Opportunity Report — HyperShark" },
      {
        property: "og:description",
        content: "From an unstructured idea to an actionable business concept.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Report,
});
function Report() {
  const { tr } = useStore();
  return (
    <AppShell>
      <div className="mb-6 flex flex-wrap justify-between gap-3 print:hidden">
        <Button asChild variant="ghost">
          <Link to="/library">
            <ArrowLeft />
            {tr("Resource Library", "Biblioteca")}
          </Link>
        </Button>
        <Button variant="gold" onClick={() => window.print()}>
          <Printer />
          {tr("Print / Save as PDF", "Imprimir / Guardar como PDF")}
        </Button>
      </div>
      <article className="mx-auto max-w-4xl overflow-hidden rounded-[20px] border border-border bg-soft-white shadow-lift print:rounded-none print:border-0 print:shadow-none">
        <header className="surface-emerald p-7 sm:p-12">
          <Wordmark />
          <p className="eyebrow mt-10 text-gold">Chapter 01 — Discover</p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl">Opportunity Report</h1>
          <p className="mt-4 font-serif text-3xl text-ivory italic">
            Nourish — a little less on her plate.
          </p>
          <span className="gold-rule mt-6" />
          <p className="mt-6 text-sm text-champagne">
            Sofia Rivera · Fictional demonstration project
          </p>
        </header>
        <div className="p-6 sm:p-12">
          <div className="mb-8 rounded-xl border border-gold/40 bg-gold-soft p-4 text-sm leading-relaxed">
            <strong>Concept, not validation.</strong> This report contains fictional demonstration
            data and hypotheses. No market research, customer demand, revenue or commercial traction
            has been verified.
          </div>
          <div className="grid gap-8">
            {OPPORTUNITY_REPORT.map((s, i) => (
              <section key={s.title} className="report-section border-b border-border pb-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg">
                    <span className="mr-3 text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </h2>
                  <StatusBadge status={s.status} />
                </div>
                <div className="mt-4 space-y-3">
                  {s.body.map((b) => (
                    <p key={b} className="text-sm leading-[1.9] text-muted-foreground">
                      {b}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <footer className="mt-8 flex items-center justify-between gap-5 text-xs text-muted-foreground">
            <Wordmark tone="dark" />
            <span>Your first business doesn’t have to be a solo journey.</span>
          </footer>
        </div>
      </article>
      <p className="mx-auto mt-4 max-w-4xl text-center text-xs text-muted-foreground print:hidden">
        {tr(
          "The button opens your browser’s print dialog. Choose Save as PDF and enable background graphics.",
          "El botón abre la ventana de impresión. Elige Guardar como PDF y activa los gráficos de fondo.",
        )}
      </p>
    </AppShell>
  );
}
