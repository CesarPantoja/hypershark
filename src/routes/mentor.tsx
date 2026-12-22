import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Send, RotateCcw, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/hs/AppShell";
import { BusinessProfilePanel } from "@/components/hs/BusinessProfilePanel";
import {
  FounderBubble,
  MentorAvatar,
  MentorBubble,
  SimulatedBadge,
  DiscoveryCard,
  TypingDots,
} from "@/components/hs/Chat";
import { ProposalCard } from "@/components/hs/ProposalCard";
import { Medallion } from "@/components/hs/Medallion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ACHIEVEMENTS } from "@/lib/data";
import { useMentor } from "@/lib/mentor/useMentor";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
export const Route = createFileRoute("/mentor")({
  head: () => ({
    meta: [
      { title: "AI Mentor — HyperShark" },
      {
        name: "description",
        content:
          "Shape your business through focused conversations and accept updates into your Living Business Profile.",
      },
      { property: "og:title", content: "AI Mentor — HyperShark" },
      {
        property: "og:description",
        content: "Your business takes shape, one thoughtful decision at a time.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Mentor,
});
function Mentor() {
  const { tr } = useStore();
  const {
    project,
    mentor,
    thinking,
    recentField,
    earnedNow,
    dismissEarned,
    send,
    resolve,
    restart,
  } = useMentor();
  const [text, setText] = useState("");
  const [tab, setTab] = useState("chat");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [mentor.messages.length, mentor.pending, thinking]);
  const earned = ACHIEVEMENTS.find((a) => a.id === earnedNow);
  const submit = (value: string) => {
    if (value.trim()) {
      void send(value);
      setText("");
    }
  };
  return (
    <AppShell flush>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-soft-white px-5 py-4">
        <div>
          <p className="eyebrow text-gold-deep">
            {tr("Your intelligent companion", "Tu compañera inteligente")}
          </p>
          <h1 className="mt-1 font-display text-2xl">
            {tr("Build it, one conversation at a time.", "Constrúyelo, una conversación a la vez.")}
          </h1>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            toast.success(
              tr(
                "Your conversation and profile are saved on this device.",
                "Tu conversación y perfil se guardaron en este dispositivo.",
              ),
            )
          }
        >
          <Bookmark />
          {tr("Save and continue later", "Guardar y continuar después")}
        </Button>
      </div>
      <div className="flex border-b border-border md:hidden">
        {["chat", "profile"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "flex-1 py-3 text-sm font-semibold",
              tab === t ? "border-b-2 border-gold" : "text-muted-foreground",
            )}
          >
            {t === "chat" ? tr("Chat", "Chat") : tr("Business Profile", "Perfil del negocio")}
          </button>
        ))}
      </div>
      <div className="grid md:h-[calc(100dvh-153px)] md:min-h-[620px] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section
          className={cn(
            "flex min-w-0 flex-col border-r border-border",
            tab !== "chat" && "hidden md:flex",
          )}
        >
          <div className="flex items-center gap-3 border-b border-border bg-soft-white px-5 py-4">
            <MentorAvatar />
            <div>
              <h2 className="text-sm font-semibold">HyperShark</h2>
              <p className="text-xs text-muted-foreground">
                Chapter {project.isDemo ? "02 — Assemble" : "01 — Discover"}
              </p>
            </div>
            <span className="ml-auto">
              <SimulatedBadge>{tr("Simulated AI", "IA simulada")}</SimulatedBadge>
            </span>
          </div>
          <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6" aria-live="polite">
            <p className="text-center text-[11px] text-muted-foreground">
              {tr(
                "Scripted coaching prototype. Your replies shape your profile; no live AI or research.",
                "Prototipo de mentoría guiada. Tus respuestas dan forma al perfil; sin IA real ni investigación.",
              )}
            </p>
            {mentor.messages.map((m) =>
              m.kind === "discovery" ? (
                <DiscoveryCard key={m.id} title={m.title ?? "Discovery"}>
                  {m.text}
                </DiscoveryCard>
              ) : m.role === "founder" ? (
                <FounderBubble key={m.id}>{m.text}</FounderBubble>
              ) : (
                <MentorBubble key={m.id}>{m.text}</MentorBubble>
              ),
            )}
            {thinking && <TypingDots label="HyperShark is thinking" />}
            {mentor.pending && (
              <ProposalCard
                key={mentor.pending.field}
                proposal={mentor.pending}
                onAccept={(v) => resolve("accept", v)}
                onReject={() => resolve("reject")}
              />
            )}
            {mentor.finished && (
              <div className="flex gap-2">
                <Button asChild variant="gold">
                  <Link to="/journey">
                    {tr("Go to my next quest", "Ir a mi próxima misión")}
                    <ArrowRight />
                  </Link>
                </Button>
                <Button variant="outline" onClick={restart}>
                  <RotateCcw />
                  {tr("New session", "Nueva sesión")}
                </Button>
              </div>
            )}
            <div ref={end} />
          </div>
          <div className="border-t border-border bg-soft-white p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {mentor.suggestions.map((s) => (
                <button
                  key={s}
                  disabled={thinking}
                  onClick={() => submit(s)}
                  className="rounded-full border border-gold/40 bg-gold-soft px-3 py-2 text-xs font-medium text-emerald transition hover:border-gold"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(text);
              }}
              className="flex items-end gap-2 rounded-2xl border border-input bg-background p-2"
            >
              <Textarea
                aria-label={tr("Message HyperShark", "Mensaje a HyperShark")}
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={thinking || !mentor.awaiting}
                placeholder={
                  mentor.pending
                    ? tr(
                        "Accept, edit or reject the proposed update above.",
                        "Acepta, edita o rechaza la actualización.",
                      )
                    : tr("One honest thought is enough…", "Una idea honesta basta…")
                }
                className="min-h-16 resize-none border-0 shadow-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit(text);
                  }
                }}
              />
              <Button
                type="submit"
                variant="gold"
                size="icon"
                disabled={!text.trim() || thinking || !mentor.awaiting}
                aria-label={tr("Send message", "Enviar mensaje")}
              >
                <Send />
              </Button>
            </form>
            <p className="mt-2 text-center text-[10px] text-muted-foreground">
              {tr(
                "Enter to send · Shift + Enter for a new line · Saved on this device",
                "Enter para enviar · Mayús + Enter para una nueva línea · Guardado aquí",
              )}
            </p>
          </div>
        </section>
        <BusinessProfilePanel
          profile={project.profile}
          highlight={recentField ? [recentField] : []}
          className={cn(
            "min-w-0 overflow-hidden bg-soft-white",
            tab !== "profile" && "hidden md:flex",
          )}
        />
      </div>
      <Dialog open={Boolean(earned)} onOpenChange={(open) => !open && dismissEarned()}>
        <DialogContent className="surface-emerald border-gold/40 text-center sm:max-w-md">
          <DialogTitle className="eyebrow text-gold">
            {tr("Achievement unlocked", "Logro desbloqueado")}
          </DialogTitle>
          <Medallion glyph={earned?.glyph ?? "gem"} size={130} animate className="mx-auto my-4" />
          <h2 className="font-display text-2xl">{earned?.name}</h2>
          <DialogDescription className="font-serif text-xl text-champagne italic">
            {earned?.description}
          </DialogDescription>
          <Button variant="gold" onClick={dismissEarned}>
            {tr("Keep discovering", "Seguir descubriendo")}
          </Button>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
