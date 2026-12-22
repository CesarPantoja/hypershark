import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Hammer, Play, Sprout } from "lucide-react";
import { useState } from "react";

import founderStudy from "@/assets/founder-study.jpg.asset.json";
import founderWelcome from "@/assets/founder-welcome.jpg.asset.json";
import { NewProjectDialog } from "@/components/hs/AppShell";
import { Wordmark } from "@/components/hs/Wordmark";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DEMO_PROJECT_ID } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HyperShark — Your next level begins with a decision" },
      {
        name: "description",
        content:
          "HyperShark is an intelligent companion that helps first-time women founders turn a business idea into an actionable business concept.",
      },
      { property: "og:title", content: "HyperShark — Your next level begins with a decision" },
      {
        property: "og:description",
        content:
          "Turn your business idea into something real, with an intelligent companion by your side.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

type Preview = "explore" | "grow" | null;

function Welcome() {
  const { tr, state, setLang, selectProject } = useStore();
  const [preview, setPreview] = useState<Preview>(null);
  const [newOpen, setNewOpen] = useState(false);

  const cards = [
    {
      id: "explore" as const,
      icon: Compass,
      label: "Explore",
      quote: tr("I want to explore entrepreneurship.", "Quiero explorar el emprendimiento."),
      text: tr(
        "Discover possibilities and learn what it takes to become a founder.",
        "Descubre posibilidades y lo que implica ser fundadora.",
      ),
    },
    {
      id: "build" as const,
      icon: Hammer,
      label: "Build",
      quote: tr("I have a business idea.", "Tengo una idea de negocio."),
      text: tr(
        "Transform your idea into an actionable business concept.",
        "Convierte tu idea en un concepto de negocio accionable.",
      ),
    },
    {
      id: "grow" as const,
      icon: Sprout,
      label: "Grow",
      quote: tr("I'm already running a business.", "Ya tengo un negocio en marcha."),
      text: tr(
        "Discover how AI can help you manage and grow your company.",
        "Descubre cómo la IA puede ayudarte a gestionar y hacer crecer tu empresa.",
      ),
    },
  ];

  return (
    <div className="min-h-dvh bg-ivory lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div className="flex min-w-0 flex-col px-5 py-6 sm:px-10 lg:px-14 lg:py-9">
        <header className="flex items-center justify-between gap-4">
          <Wordmark tone="dark" />
          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label={tr("Language", "Idioma")}
              className="flex rounded-full border border-border bg-soft-white p-0.5 text-xs font-semibold"
            >
              {(["en", "es"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={state.lang === lang}
                  onClick={() => setLang(lang)}
                  className={cn(
                    "rounded-full px-3 py-1.5 uppercase",
                    state.lang === lang ? "bg-emerald text-soft-white" : "text-muted-foreground",
                  )}
                >
                  {lang}
                </button>
              ))}
            </div>
            <Link
              to="/pitch"
              className="eyebrow hidden text-emerald underline-offset-4 hover:underline sm:inline"
            >
              {tr("Pitch", "Pitch")}
            </Link>
          </div>
        </header>

        <div className="mt-10 max-w-2xl animate-rise lg:mt-14">
          <p className="eyebrow text-gold-deep">
            {tr("For first-time women founders", "Para mujeres que emprenden por primera vez")}
          </p>
          <h1 className="mt-4 font-display text-[2.1rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            {tr(
              "Your next level begins with a decision.",
              "Tu próximo nivel empieza con una decisión.",
            )}
          </h1>
          <span className="gold-rule mt-6" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {tr(
              "Turn your business idea into something real, with an intelligent companion by your side.",
              "Convierte tu idea de negocio en algo real, con una compañera inteligente a tu lado.",
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button variant="gold" size="lg" onClick={() => setNewOpen(true)}>
              {tr("Start my journey", "Empezar mi camino")}
              <ArrowRight aria-hidden />
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-emerald/30 bg-transparent"
            >
              <Link to="/dashboard" onClick={() => selectProject(DEMO_PROJECT_ID)}>
                {tr("Explore interactive demo", "Explorar la demo interactiva")}
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-12">
          {cards.map((card, i) => {
            const primary = card.id === "build";
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => (card.id === "build" ? setNewOpen(true) : setPreview(card.id))}
                style={{ animationDelay: `${150 + i * 90}ms` }}
                className={cn(
                  "group relative flex animate-rise flex-col rounded-2xl border p-5 text-left transition duration-300 hover:-translate-y-1",
                  primary
                    ? "surface-emerald border-gold/60 shadow-lift"
                    : "border-border bg-soft-white shadow-soft hover:border-gold/60",
                )}
              >
                <span className="flex items-center justify-between">
                  <span className={cn("eyebrow", primary ? "text-gold" : "text-gold-deep")}>
                    {card.label}
                  </span>
                  <card.icon
                    aria-hidden
                    className={cn("size-5", primary ? "text-gold" : "text-gold-deep")}
                  />
                </span>
                <span
                  className={cn(
                    "mt-4 font-serif text-2xl leading-tight italic",
                    primary ? "text-soft-white" : "text-emerald",
                  )}
                >
                  “{card.quote}”
                </span>
                <span
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    primary ? "text-champagne" : "text-muted-foreground",
                  )}
                >
                  {card.text}
                </span>
                <span
                  className={cn(
                    "mt-5 inline-flex items-center gap-1.5 text-xs font-semibold",
                    primary ? "text-gold" : "text-emerald",
                  )}
                >
                  {primary
                    ? tr("Begin now", "Empezar ahora")
                    : tr("Preview what's coming", "Ver lo que viene")}
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </button>
            );
          })}
        </div>

        <Link
          to="/demo"
          className="mt-5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-gold/50 bg-gold-soft px-5 py-4 transition hover:shadow-gold"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-gold text-emerald-deep">
            <Play aria-hidden className="size-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">
              {tr("Try the interactive demo", "Prueba la demo interactiva")}
            </span>
            <span className="block text-xs text-muted-foreground">
              {tr(
                "Watch an idea become a business concept in 60 seconds.",
                "Mira cómo una idea se convierte en un concepto de negocio en 60 segundos.",
              )}
            </span>
          </span>
          <ArrowRight aria-hidden className="size-4 text-gold-deep" />
        </Link>

        <p className="mt-auto pt-8 text-xs text-muted-foreground">
          {tr(
            "Hackathon prototype. The demo uses a fictional founder, Sofia Rivera, and simulated AI.",
            "Prototipo de hackathon. La demo usa una fundadora ficticia, Sofia Rivera, e IA simulada.",
          )}
        </p>
      </div>

      <div className="relative hidden min-h-dvh lg:block">
        <img
          src={founderWelcome.url}
          width={1152}
          height={1440}
          alt={tr(
            "A woman founder standing by a window in warm evening light",
            "Una fundadora junto a una ventana con luz cálida de tarde",
          )}
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-emerald-deep/85 via-emerald-deep/10 to-transparent"
        />
        <div className="absolute inset-x-10 bottom-10 text-soft-white">
          <p className="font-serif text-4xl leading-tight italic">
            {tr(
              "Great mentors were beginners once, too.",
              "Las grandes mentoras también fueron principiantes.",
            )}
          </p>
          <span className="gold-rule mt-5" />
          <p className="eyebrow mt-5 text-champagne">
            {tr("Mentorship · Strategy · Growth", "Mentoría · Estrategia · Crecimiento")}
          </p>
        </div>
      </div>

      <NewProjectDialog open={newOpen} onOpenChange={setNewOpen} />

      <Dialog open={preview !== null} onOpenChange={(open) => !open && setPreview(null)}>
        <DialogContent className="overflow-hidden p-0 sm:max-w-2xl">
          <div className="grid sm:grid-cols-[2fr_3fr]">
            <img
              src={founderStudy.url}
              alt=""
              loading="lazy"
              className="hidden h-full max-h-[28rem] w-full object-cover sm:block"
            />
            <div className="p-6 sm:p-8">
              <DialogHeader className="text-left">
                <p className="eyebrow text-gold-deep">
                  {tr("Future experience", "Experiencia futura")}
                </p>
                <DialogTitle className="font-display text-2xl leading-tight">
                  {preview === "explore"
                    ? tr(
                        "Sharkies — explore entrepreneurship",
                        "Sharkies — explora el emprendimiento",
                      )
                    : tr(
                        "HyperShark OS — grow your company",
                        "HyperShark OS — haz crecer tu empresa",
                      )}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed">
                  {preview === "explore"
                    ? tr(
                        "A gentle first step for women who are curious but don't have an idea yet.",
                        "Un primer paso amable para mujeres con curiosidad que aún no tienen una idea.",
                      )
                    : tr(
                        "An intelligent operating system for founders who are already in business.",
                        "Un sistema operativo inteligente para fundadoras que ya tienen un negocio.",
                      )}
                </DialogDescription>
              </DialogHeader>
              <ul className="mt-5 space-y-3 text-sm">
                {(preview === "explore"
                  ? [
                      tr(
                        "Try on different kinds of businesses in short, guided stories.",
                        "Prueba distintos tipos de negocio en historias breves y guiadas.",
                      ),
                      tr(
                        "Find the problems you care enough about to solve.",
                        "Encuentra los problemas que te importan lo suficiente para resolverlos.",
                      ),
                      tr(
                        "Meet founders who started exactly where you are.",
                        "Conoce a fundadoras que empezaron justo donde estás.",
                      ),
                    ]
                  : [
                      tr(
                        "Weekly priorities, business health and decisions in one place.",
                        "Prioridades semanales, salud del negocio y decisiones en un solo lugar.",
                      ),
                      tr(
                        "AI teammates for marketing, sales, finance and research.",
                        "Compañeras de IA para marketing, ventas, finanzas e investigación.",
                      ),
                      tr(
                        "You stay in charge: every important decision waits for your approval.",
                        "Tú mandas: cada decisión importante espera tu aprobación.",
                      ),
                    ]
                ).map((line) => (
                  <li key={line} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <span aria-hidden className="mt-2 h-[2px] w-4 rounded-full bg-gold" />
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-2">
                {preview === "grow" && (
                  <Button asChild variant="default">
                    <Link to="/os">{tr("See the concept", "Ver el concepto")}</Link>
                  </Button>
                )}
                <Button
                  variant="gold"
                  onClick={() => {
                    setPreview(null);
                    setNewOpen(true);
                  }}
                >
                  {tr("Start with Build today", "Empieza hoy con Build")}
                </Button>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                {tr(
                  "Not available yet. Shown as a preview of what comes next.",
                  "Aún no disponible. Se muestra como adelanto de lo que viene.",
                )}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
