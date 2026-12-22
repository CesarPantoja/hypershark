import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Lightbulb } from "lucide-react";

import horizon from "@/assets/horizon.jpg.asset.json";
import { AppShell } from "@/components/hs/AppShell";
import { JourneyPath } from "@/components/hs/JourneyPath";
import { Medallion } from "@/components/hs/Medallion";
import { StatusBadge, StatusLegend } from "@/components/hs/StatusBadge";
import { Button } from "@/components/ui/button";
import { ACHIEVEMENTS, CHAPTERS, FIELD_LABELS } from "@/lib/data";
import { useStore } from "@/lib/store";
import type { FieldKey } from "@/lib/types";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Home — HyperShark" },
      {
        name: "description",
        content: "Your founder dashboard: where you are on The Shark Journey and what to do next.",
      },
      { property: "og:title", content: "Home — HyperShark" },
      {
        property: "og:description",
        content: "Your founder dashboard: where you are on The Shark Journey and what to do next.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const GLANCE: FieldKey[] = ["customer", "problem", "solution", "revenue", "assumptions"];

function Dashboard() {
  const { state, project, tr } = useStore();
  const firstName = state.founderName.split(" ")[0] ?? state.founderName;
  const completed = project.isDemo ? 1 : 0;
  const current = CHAPTERS[completed] ?? CHAPTERS[0];
  const pct = Math.round((completed / CHAPTERS.length) * 100);
  const earnedIds = Object.keys(project.earned).sort((a, b) =>
    (project.earned[b] ?? "").localeCompare(project.earned[a] ?? ""),
  );
  const recent = ACHIEVEMENTS.find((a) => a.id === earnedIds[0]);
  const numberWords = ["None", "One", "Two", "Three", "Four"];

  return (
    <AppShell>
      <div className="mb-8">
        <p className="eyebrow text-gold-deep">{tr("Founder dashboard", "Panel de la fundadora")}</p>
        <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
          {tr(`Welcome back, ${firstName}.`, `Bienvenida de nuevo, ${firstName}.`)}
        </h1>
        <p className="mt-2 font-serif text-2xl text-muted-foreground italic">
          {tr("Great results are also planned.", "Grandes resultados también se planean.")}
        </p>
      </div>

      <section className="surface-emerald relative overflow-hidden rounded-[20px] shadow-lift">
        <img
          src={horizon.url}
          width={1792}
          height={1008}
          fetchPriority="high"
          alt=""
          className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-30 mask-l-from-10% md:block"
        />
        <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <p className="eyebrow text-gold">The Shark Journey</p>
            <h2 className="mt-3 font-display text-2xl leading-tight text-soft-white sm:text-3xl">
              {tr("Chapter", "Capítulo")} {current?.number} — {current?.title}
            </h2>
            <dl className="mt-4 space-y-1 text-sm text-champagne">
              <div className="flex gap-2">
                <dt>{tr("Current project:", "Proyecto actual:")}</dt>
                <dd className="font-semibold text-soft-white">{project.name}</dd>
              </div>
              <div>
                <dt className="sr-only">{tr("Milestones", "Hitos")}</dt>
                <dd>
                  {tr(
                    `${numberWords[completed] ?? completed} of four milestones completed.`,
                    `${completed} de cuatro hitos completados.`,
                  )}
                </dd>
              </div>
            </dl>
            <Button asChild variant="gold" size="lg" className="mt-6">
              <Link to="/journey">
                {tr("Continue my journey", "Continuar mi camino")}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <div className="rounded-2xl border border-gold/25 bg-emerald-deep/60 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-display text-4xl text-gold-gradient">{pct}%</p>
              <p className="text-right text-xs leading-snug text-champagne">
                {tr(
                  "of the concept-building journey completed",
                  "del camino de creación del concepto completado",
                )}
              </p>
            </div>
            <div
              className="mt-4 h-1.5 overflow-hidden rounded-full bg-emerald-soft"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={tr("Journey progress", "Progreso del camino")}
            >
              <div
                className="h-full rounded-full bg-linear-to-r from-gold-deep to-gold"
                style={{ width: `${Math.max(pct, 3)}%` }}
              />
            </div>
            <JourneyPath project={project} className="mt-7" />
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="flex flex-col rounded-[18px] border border-border bg-card p-6 shadow-soft">
          <p className="eyebrow text-gold-deep">{tr("Next quest", "Próxima misión")}</p>
          <h2 className="mt-3 font-display text-xl leading-snug">
            {tr("Discover your missing capabilities.", "Descubre las capacidades que te faltan.")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {tr(
              "Explore what you can do yourself, what AI can support and where you might need help.",
              "Explora lo que puedes hacer tú, lo que la IA puede apoyar y dónde podrías necesitar ayuda.",
            )}
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Clock aria-hidden className="size-3.5" />
            {tr("Estimated time: 10 minutes.", "Tiempo estimado: 10 minutos.")}
          </p>
          <Button asChild className="mt-auto self-start" style={{ marginTop: "1.5rem" }}>
            <Link to="/mentor">{tr("Start quest", "Empezar misión")}</Link>
          </Button>
        </section>

        <section className="flex flex-col items-center rounded-[18px] border border-border bg-card p-6 text-center shadow-soft">
          <p className="eyebrow self-start text-gold-deep">
            {tr("Recent achievement", "Logro reciente")}
          </p>
          {recent ? (
            <>
              <Medallion glyph={recent.glyph} size={104} className="mt-4" />
              <h2 className="mt-4 font-display text-xl">{recent.name}</h2>
              <p className="mt-1 font-serif text-lg text-muted-foreground italic">
                {recent.id === "hidden-gem"
                  ? tr(
                      "You discovered an overlooked opportunity.",
                      "Descubriste una oportunidad que nadie veía.",
                    )
                  : recent.description}
              </p>
            </>
          ) : (
            <>
              <Medallion glyph="gem" size={104} locked className="mt-4" />
              <h2 className="mt-4 font-display text-xl">
                {tr("Your first medallion awaits", "Tu primer medallón te espera")}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {tr(
                  "Earned through thoughtful decisions, never through streaks.",
                  "Se gana con decisiones meditadas, nunca con rachas.",
                )}
              </p>
            </>
          )}
          <Button asChild variant="outline" className="mt-5">
            <Link to="/achievements">{tr("View collection", "Ver colección")}</Link>
          </Button>
        </section>

        <section className="flex flex-col rounded-[18px] border border-rose/30 bg-rose-soft p-6">
          <p className="eyebrow flex items-center gap-1.5 text-rose-deep">
            <Lightbulb aria-hidden className="size-3.5" />
            {tr("A thought from HyperShark", "Una idea de HyperShark")}
          </p>
          <p className="mt-4 font-serif text-[1.6rem] leading-tight italic">
            {tr(
              "“You may not need to build an application before finding your first paying customer.”",
              "“Quizá no necesites construir una aplicación antes de encontrar a tu primera clienta que pague.”",
            )}
          </p>
          <Button
            asChild
            variant="ghost"
            className="mt-auto self-start px-0 text-rose-deep hover:bg-transparent hover:underline"
            style={{ marginTop: "1.25rem" }}
          >
            <Link to="/mentor">
              {tr("Explore this insight", "Explorar esta idea")}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </section>
      </div>

      <section className="mt-6 rounded-[18px] border border-border bg-card p-6 shadow-soft sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-gold-deep">
              {tr("My business at a glance", "Mi negocio de un vistazo")}
            </p>
            <h2 className="mt-2 font-display text-2xl">{project.name}</h2>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/business">{tr("Open My Business", "Abrir Mi negocio")}</Link>
          </Button>
        </div>
        <StatusLegend className="mt-4" />
        <dl className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <dt className="flex flex-wrap items-center gap-2 text-[13px] font-semibold tracking-wide">
              {tr("Business idea", "Idea de negocio")}
              <StatusBadge status="decision" />
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed">{project.idea}</dd>
          </div>
          {GLANCE.map((key) => {
            const label =
              key === "assumptions"
                ? { en: "Assumptions to test", es: "Supuestos por probar" }
                : FIELD_LABELS[key];
            const field = project.profile[key];
            return (
              <div key={key} className="border-t border-border/70 pt-4">
                <dt className="flex flex-wrap items-center gap-2 text-[13px] font-semibold tracking-wide">
                  {tr(label.en, label.es)}
                  <StatusBadge status={field.status} />
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-foreground">
                  {field.value || (
                    <span className="text-muted-foreground italic">
                      {tr("Not yet explored with HyperShark.", "Aún sin explorar con HyperShark.")}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>
    </AppShell>
  );
}
