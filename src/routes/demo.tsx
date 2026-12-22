import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, FileText, Pencil, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/hs/AppShell";
import { BusinessProfilePanel } from "@/components/hs/BusinessProfilePanel";
import {
  FounderBubble,
  MentorAvatar,
  MentorBubble,
  SimulatedBadge,
  DiscoveryCard,
} from "@/components/hs/Chat";
import { Medallion } from "@/components/hs/Medallion";
import { StatusBadge } from "@/components/hs/StatusBadge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { demoProfile, DEMO_UPDATES } from "@/lib/demo";
import { FIELD_LABELS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { FIELD_KEYS } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "The 60-second demo — HyperShark" },
      {
        name: "description",
        content: "Watch a fictional idea become an actionable business concept with HyperShark.",
      },
      { property: "og:title", content: "The 60-second demo — HyperShark" },
      { property: "og:description", content: "Watch the Living Business Profile take shape." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Demo,
});
const IDEA =
  "I want to help busy professional women eat healthier, but I have no idea where to start.";
function Demo() {
  const { state, setState, resetDemo, tr } = useStore();
  const { step, accepted } = state.demo;
  const [input, setInput] = useState(IDEA);
  const [choice, setChoice] = useState("Decision fatigue");
  const [mobileTab, setMobileTab] = useState("chat");
  const [editing, setEditing] = useState(false);
  const [solution, setSolution] = useState(DEMO_UPDATES.solution?.value ?? "");
  const [rejected, setRejected] = useState(false);
  const go = (n: number) => setState((p) => ({ ...p, demo: { ...p.demo, step: n } }));
  const profile = demoProfile(accepted);
  if (accepted) profile.solution = { value: solution, status: "assumption" };
  const restart = () => {
    resetDemo();
    setInput(IDEA);
    setChoice("Decision fatigue");
    setSolution(DEMO_UPDATES.solution?.value ?? "");
    setRejected(false);
    setMobileTab("chat");
  };
  const pick = (value: string) => {
    setChoice(value);
    go(3);
  };
  const insight =
    choice === "Decision fatigue"
      ? "What if your customer doesn't need another recipe application? What if she simply wants someone to remove the daily decision of what to eat?"
      : choice === "Lack of time"
        ? "What if she needs the planning done for her, not another collection of recipes? A ready weekly plan could save her the time of starting from scratch."
        : choice === "High costs"
          ? "What if a plan built around what she already buys could reduce convenience spending? That is a promising hypothesis — not a proven saving."
          : "What if she needs a simple, personalized path through all the nutrition advice? Start with one week she can actually follow.";
  return (
    <AppShell flush>
      <div className="border-b border-border bg-soft-white px-5 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow text-gold-deep">
              {tr("The 60-second transformation", "La transformación en 60 segundos")}
            </p>
            <h1 className="mt-2 font-display text-2xl">
              {tr(
                "An idea. An opportunity. A next step.",
                "Una idea. Una oportunidad. Un siguiente paso.",
              )}
            </h1>
          </div>
          <Button variant="outline" size="sm" onClick={restart}>
            <RotateCcw />
            {tr("Restart demo", "Reiniciar demo")}
          </Button>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex gap-1.5" aria-label={`Step ${step} of 6`}>
            {Array.from({ length: 6 }, (_, i) => (
              <span
                key={i}
                className={cn("h-1.5 w-7 rounded-full sm:w-10", i < step ? "bg-gold" : "bg-ivory")}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {tr(
              "A few clicks. No login. No real AI required.",
              "Unos pocos clics. Sin cuenta. Sin IA real.",
            )}
          </span>
        </div>
      </div>
      <div className="flex border-b border-border md:hidden">
        {["chat", "profile"].map((tab) => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={cn(
              "flex-1 py-3 text-sm font-semibold",
              mobileTab === tab ? "border-b-2 border-gold text-emerald" : "text-muted-foreground",
            )}
          >
            {tab === "chat" ? tr("Chat", "Chat") : tr("Business Profile", "Perfil del negocio")}
          </button>
        ))}
      </div>
      <div className="grid min-h-[calc(100dvh-210px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div
          className={cn(
            "min-w-0 border-r border-border bg-background",
            mobileTab !== "chat" && "hidden md:block",
          )}
        >
          <div className="flex items-center gap-3 border-b border-border px-5 py-4">
            <MentorAvatar />
            <div>
              <h2 className="text-sm font-semibold">HyperShark</h2>
              <p className="text-xs text-muted-foreground">Chapter 01 — Discover · Sofia Rivera</p>
            </div>
            <span className="ml-auto">
              <SimulatedBadge>{tr("Simulated AI", "IA simulada")}</SimulatedBadge>
            </span>
          </div>
          <div className="space-y-5 p-5 sm:p-7" aria-live="polite">
            <p className="text-center text-[11px] text-muted-foreground">
              {tr(
                "Fictional founder and business. No research or demand has been validated.",
                "Fundadora y negocio ficticios. No se ha validado investigación ni demanda.",
              )}
            </p>
            {step === 1 && (
              <>
                <MentorBubble>
                  {tr(
                    "Hi Sofia. Let's start with the business you want to build. Tell me the idea that's been on your mind.",
                    "Hola Sofia. Empecemos por el negocio que quieres construir. Cuéntame la idea que tienes en mente.",
                  )}
                </MentorBubble>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (input.trim()) go(2);
                  }}
                  className="rounded-2xl border border-gold/40 bg-soft-white p-4 shadow-soft"
                >
                  <Textarea
                    aria-label="Your business idea"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="min-h-28 border-0 shadow-none"
                  />
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {tr(
                        "Try Sofia’s idea, or type your own.",
                        "Prueba la idea de Sofia o escribe la tuya.",
                      )}
                    </span>
                    <Button variant="gold" type="submit" disabled={!input.trim()}>
                      <Send />
                      {tr("Send", "Enviar")}
                    </Button>
                  </div>
                </form>
              </>
            )}
            {step >= 2 && <FounderBubble>{input}</FounderBubble>}
            {step >= 2 && (
              <MentorBubble>
                {tr(
                  "Let's explore the problem before building the solution. What makes healthy eating difficult for these women?",
                  "Exploremos el problema antes de construir la solución. ¿Qué les dificulta comer de forma saludable?",
                )}
              </MentorBubble>
            )}
            {step === 2 && (
              <div className="ml-11 grid grid-cols-2 gap-2">
                {["Lack of time", "Lack of knowledge", "High costs", "Decision fatigue"].map(
                  (c, i) => (
                    <button
                      key={c}
                      onClick={() => pick(c)}
                      className="rounded-xl border border-border bg-soft-white px-3 py-4 text-left text-sm font-semibold transition hover:border-gold hover:bg-gold-soft"
                    >
                      {tr(
                        c,
                        [
                          "Falta de tiempo",
                          "Falta de conocimiento",
                          "Costos altos",
                          "Fatiga de decisión",
                        ][i] ?? c,
                      )}
                      <ArrowRight className="mt-2 size-4 text-gold-deep" />
                    </button>
                  ),
                )}
              </div>
            )}
            {step >= 3 && (
              <>
                <FounderBubble>{choice}</FounderBubble>
                <DiscoveryCard title={tr("The hidden opportunity", "La oportunidad escondida")}>
                  {insight}
                </DiscoveryCard>
              </>
            )}
            {step === 3 && (
              <div className="ml-0 rounded-2xl border border-gold/60 bg-soft-white p-5 shadow-lift sm:ml-11">
                <p className="eyebrow flex items-center gap-2 text-gold-deep">
                  <Sparkles className="size-4" />
                  {tr("A possible business", "Un posible negocio")}
                </p>
                <h3 className="mt-2 font-display text-xl">Nourish</h3>
                <p className="mt-1 font-serif text-xl italic">Personalized weekly meal planning.</p>
                <dl className="mt-4 space-y-3">
                  {FIELD_KEYS.filter((k) => DEMO_UPDATES[k]).map((k) => (
                    <div key={k}>
                      <dt className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                        {tr(FIELD_LABELS[k].en, FIELD_LABELS[k].es)}
                        <StatusBadge status="assumption" />
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed">
                        {k === "solution" && editing ? (
                          <Textarea
                            aria-label="Edit proposed solution"
                            value={solution}
                            onChange={(e) => setSolution(e.target.value)}
                          />
                        ) : k === "solution" ? (
                          solution
                        ) : (
                          DEMO_UPDATES[k]?.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  {tr(
                    "These are hypotheses, not validated market findings. You decide what enters your business profile.",
                    "Son hipótesis, no hallazgos validados. Tú decides qué entra en tu perfil.",
                  )}
                </p>
                {rejected && (
                  <p className="mt-3 text-sm text-rose-deep">
                    {tr(
                      "Nothing was added. Edit the idea, or accept it when you are ready.",
                      "No se añadió nada. Edita la idea o acéptala cuando estés lista.",
                    )}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    variant="gold"
                    disabled={!solution.trim()}
                    onClick={() => setState((p) => ({ ...p, demo: { step: 4, accepted: true } }))}
                  >
                    <Check />
                    {tr("Accept proposed update", "Aceptar actualización propuesta")}
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setEditing(!editing)}>
                    <Pencil />
                    {tr("Edit", "Editar")}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setRejected(true)}>
                    <X />
                    {tr("Reject", "Rechazar")}
                  </Button>
                </div>
              </div>
            )}
            {step === 4 && (
              <div className="surface-emerald rounded-2xl border border-gold/40 p-6 text-center">
                <p className="eyebrow text-gold">
                  {tr("Achievement unlocked", "Logro desbloqueado")}
                </p>
                <Medallion glyph="gem" size={128} animate className="mt-5" />
                <h3 className="mt-4 font-display text-2xl text-soft-white">Hidden Gem</h3>
                <p className="mt-2 font-serif text-2xl text-ivory italic">
                  {tr(
                    "You discovered an opportunity beyond your original idea.",
                    "Descubriste una oportunidad más allá de tu idea original.",
                  )}
                </p>
                <Button variant="gold" className="mt-6" onClick={() => go(5)}>
                  {tr("What comes next?", "¿Qué sigue?")}
                  <ArrowRight />
                </Button>
              </div>
            )}
            {step >= 5 && (
              <>
                <MentorBubble>
                  {tr(
                    "Before building an application, let's test whether customers will pay for the outcome.",
                    "Antes de construir una aplicación, probemos si las clientas pagarían por el resultado.",
                  )}
                </MentorBubble>
                <div className="ml-11 rounded-2xl border border-gold/40 bg-gold-soft p-5">
                  <p className="eyebrow text-gold-deep">
                    {tr("Your first experiment", "Tu primer experimento")}
                  </p>
                  <ol className="mt-3 space-y-3">
                    {[
                      "Interview five potential customers.",
                      "Offer a manually personalized weekly meal plan.",
                      "Test a proposed price.",
                      "Look for actual purchase commitments.",
                    ].map((s, i) => (
                      <li key={s} className="flex gap-3 text-sm">
                        <span className="font-display text-gold-deep">0{i + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </>
            )}
            {step === 5 && (
              <Button variant="gold" className="ml-11" onClick={() => go(6)}>
                {tr("See my transformation", "Ver mi transformación")}
                <ArrowRight />
              </Button>
            )}
            {step === 6 && (
              <div className="animate-rise rounded-2xl border border-border bg-soft-white p-5">
                <p className="eyebrow text-gold-deep">
                  {tr("Look how far you came", "Mira cuánto avanzaste")}
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-ivory p-4">
                    <p className="eyebrow text-muted-foreground">Before</p>
                    <p className="mt-3 font-serif text-xl italic">An unstructured business idea.</p>
                  </div>
                  <div className="rounded-xl bg-gold-soft p-4">
                    <p className="eyebrow text-gold-deep">After</p>
                    <ul className="mt-3 space-y-2">
                      {[
                        "Defined customer hypothesis.",
                        "Identified problem.",
                        "Proposed solution.",
                        "Potential revenue model.",
                        "Key business assumption.",
                        "Affordable validation experiment.",
                      ].map((s) => (
                        <li key={s} className="flex gap-2 text-xs leading-relaxed">
                          <Check className="mt-0.5 size-3 shrink-0 text-gold-deep" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Button asChild variant="gold" className="mt-5">
                  <Link to="/report">
                    <FileText />
                    {tr("View my Opportunity Report", "Ver mi informe de oportunidad")}
                  </Link>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  {tr(
                    "A business concept is not validated customer demand. The next step is to test it.",
                    "Un concepto no es demanda validada. El siguiente paso es probarlo.",
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
        <BusinessProfilePanel
          profile={profile}
          highlight={accepted ? ["customer", "problem", "solution", "revenue", "assumptions"] : []}
          className={cn("min-w-0 bg-soft-white", mobileTab !== "profile" && "hidden md:flex")}
        />
      </div>
    </AppShell>
  );
}
