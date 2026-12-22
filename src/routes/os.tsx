import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, CheckCircle2, Lock, Users } from "lucide-react";
import { AppShell, PageHeader } from "@/components/hs/AppShell";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/os")({
  head: () => ({
    meta: [
      { title: "Founder Operating System — HyperShark" },
      {
        name: "description",
        content: "A visual future concept for your lifelong founder companion.",
      },
      { property: "og:title", content: "Founder Operating System — HyperShark" },
      {
        property: "og:description",
        content: "Coming later: an intelligent workspace to manage and grow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OS,
});
function OS() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Visual future concept only"
        title="Coming later — Your Founder Operating System"
        subtitle="Learn. Build. Grow."
      />
      <div className="surface-emerald rounded-2xl p-7">
        <p className="eyebrow text-gold">You lead. Your company moves.</p>
        <p className="mt-4 max-w-2xl font-serif text-3xl italic">
          One intelligent workspace for your priorities, your people and your next decision.
        </p>
        <p className="mt-5 text-sm text-champagne">
          Illustrative content below. No real agents, automation, financial data or business
          operations are running.
        </p>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {[
          {
            title: "Strategic priorities",
            lines: [
              "Learn which customers return",
              "Protect time for product quality",
              "Decide before adding another channel",
            ],
          },
          {
            title: "Business health",
            lines: [
              "Illustrative status: steady",
              "Customer feedback needs review",
              "Capacity: comfortable this week",
            ],
          },
          {
            title: "Weekly objectives",
            lines: [
              "Review customer conversations",
              "Refine one offer",
              "Make one evidence-based decision",
            ],
          },
          {
            title: "Financial indicators",
            lines: [
              "Illustrative revenue: $4,680",
              "Illustrative operating result: $1,200",
              "Not actual business results",
            ],
          },
          {
            title: "Decisions requiring approval",
            lines: [
              "Review next week’s campaign",
              "Approve a collaborator brief",
              "Choose the next customer experiment",
            ],
          },
          {
            title: "Human team",
            lines: [
              "Sofia — Founder",
              "Nutrition collaborator — proposed",
              "Operations support — proposed",
            ],
          },
        ].map((c) => (
          <section key={c.title} className="rounded-2xl border border-border bg-card p-5">
            <h2 className="font-display text-base">{c.title}</h2>
            <ul className="mt-4 space-y-3">
              {c.lines.map((l) => (
                <li key={l} className="flex gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-gold-deep" />
                  {l}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="mt-7 rounded-2xl border border-border bg-card p-6">
        <h2 className="flex items-center gap-2 font-display text-xl">
          <Users className="size-5 text-gold-deep" />
          Your illustrative AI workforce
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Marketing Agent",
            "Sales Agent",
            "Finance Agent",
            "Operations Agent",
            "Research Agent",
            "Executive Assistant",
          ].map((a) => (
            <div
              key={a}
              className="flex items-center gap-3 rounded-xl border border-dashed border-border bg-ivory p-4"
            >
              <Bot className="size-6 text-gold-deep" />
              <div>
                <h3 className="text-sm font-semibold">{a}</h3>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Lock className="size-2.5" />
                  Future concept · Not active
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Button asChild variant="gold" className="mt-7">
        <Link to="/dashboard">
          Return to my journey
          <ArrowRight />
        </Link>
      </Button>
    </AppShell>
  );
}
