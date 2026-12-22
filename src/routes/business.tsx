import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useState } from "react";
import { Pencil, Plus, Sparkles, TriangleAlert, FileText } from "lucide-react";
import { AppShell, PageHeader } from "@/components/hs/AppShell";
import { StatusBadge } from "@/components/hs/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CANVAS_BLOCKS, FIELD_LABELS } from "@/lib/data";
import { computeFinance } from "@/lib/finance";
import { useStore } from "@/lib/store";
import type { CanvasKey, FieldKey, Status } from "@/lib/types";
import { cn } from "@/lib/utils";
const TABS = [
  { id: "overview", label: "Overview" },
  { id: "canvas", label: "Business Model Canvas" },
  { id: "customer", label: "Customer Profile" },
  { id: "market", label: "Market Research" },
  { id: "finance", label: "Financial Model" },
  { id: "team", label: "Team" },
  { id: "assumptions", label: "Assumptions and Evidence" },
  { id: "documents", label: "Documents" },
];
export const Route = createFileRoute("/business")({
  validateSearch: z.object({ tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "My Business — HyperShark" },
      {
        name: "description",
        content:
          "An editable workspace for your business concept, canvas, assumptions and financial scenarios.",
      },
      { property: "og:title", content: "My Business — HyperShark" },
      { property: "og:description", content: "Your business takes shape here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Business,
});
function Business() {
  const { project, updateProject, tr } = useStore();
  const { tab: raw } = Route.useSearch();
  const tab = TABS.some((t) => t.id === raw) ? raw : "overview";
  const [edit, setEdit] = useState<{
    kind: "canvas" | "profile";
    key: CanvasKey | FieldKey;
    title: string;
    value: string;
    status: Status;
  } | null>(null);
  const [newAssumption, setNewAssumption] = useState(false);
  const [assumptionText, setAssumptionText] = useState("");
  const [experiment, setExperiment] = useState("");
  const f = computeFinance(project.finance);
  const money = (v: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(v);
  const profileCard = (key: FieldKey) => {
    const field = project.profile[key];
    return (
      <article key={key} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg">{FIELD_LABELS[key].en}</h2>
          <StatusBadge status={field.status} />
        </div>
        <p className="mt-4 text-sm leading-relaxed">
          {field.value || "Not yet explored. A conversation is a good place to begin."}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-5"
          onClick={() =>
            setEdit({
              kind: "profile",
              key,
              title: FIELD_LABELS[key].en,
              value: field.value,
              status: field.status,
            })
          }
        >
          <Pencil />
          Edit
        </Button>
      </article>
    );
  };
  return (
    <AppShell>
      <PageHeader
        eyebrow="My Business"
        title={project.name}
        subtitle={tr(
          "A living workspace, not a finished plan.",
          "Un espacio vivo, no un plan terminado.",
        )}
        actions={
          <Button asChild variant="gold">
            <Link to="/mentor">
              <Sparkles />
              {tr("Explore with HyperShark", "Explorar con HyperShark")}
            </Link>
          </Button>
        }
      />
      <nav aria-label="Business sections" className="mb-7 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link
            key={t.id}
            to="/business"
            search={{ tab: t.id }}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-semibold transition",
              tab === t.id
                ? "border-emerald bg-emerald text-soft-white"
                : "border-border bg-card text-muted-foreground hover:border-gold",
            )}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      {tab === "overview" && (
        <>
          <div className="mb-5 rounded-2xl border border-border bg-card p-6">
            <p className="eyebrow text-gold-deep">Business idea</p>
            <p className="mt-3 font-serif text-2xl italic">{project.idea}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {project.isDemo
                ? "Fictional demo business. No market validation has been completed."
                : "Your draft. Information needs evidence before it can be treated as validated."}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {(
              ["vision", "customer", "problem", "solution", "valueProp", "revenue"] as FieldKey[]
            ).map(profileCard)}
          </div>
        </>
      )}
      {tab === "canvas" && (
        <>
          <div className="mb-5 rounded-xl border border-gold/40 bg-gold-soft p-4 text-xs leading-relaxed">
            All nine blocks are editable. Sample entries are hypotheses, not validated business
            findings. Select a block to refine it.
          </div>
          <div className="grid gap-3 md:grid-cols-5">
            {CANVAS_BLOCKS.map((b) => (
              <button
                key={b.key}
                onClick={() =>
                  setEdit({
                    kind: "canvas",
                    key: b.key,
                    title: b.title,
                    value: project.canvas[b.key],
                    status: "assumption",
                  })
                }
                className={cn(
                  "group min-h-44 rounded-xl border border-border bg-card p-5 text-left shadow-soft transition hover:border-gold/60",
                  b.key === "costs" ? "md:col-span-3" : b.key === "revenue" ? "md:col-span-2" : "",
                  b.key === "partners" || b.key === "value" || b.key === "segments"
                    ? "md:row-span-2"
                    : "",
                )}
              >
                <p className="flex items-center justify-between text-[10px] font-semibold text-gold-deep">
                  <span>0{b.n} · HYPOTHESIS</span>
                  <Pencil className="size-3.5" />
                </p>
                <h2 className="mt-3 font-display text-base">{b.title}</h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {project.canvas[b.key] || b.hint}
                </p>
              </button>
            ))}
          </div>
        </>
      )}
      {tab === "customer" && (
        <div className="grid gap-5 sm:grid-cols-2">
          {(["customer", "problem", "valueProp", "solution"] as FieldKey[]).map(profileCard)}
        </div>
      )}
      {tab === "market" && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            {profileCard("market")}
            {profileCard("risks")}
          </div>
          <section className="mt-5 rounded-2xl border border-border bg-card p-6">
            <p className="eyebrow text-gold-deep">Research still required</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {[
                "How many people fit your customer profile?",
                "What do they currently use and pay for?",
                "Where can you reach them without advertising?",
                "Which local rules apply to your proposed service?",
              ].map((s) => (
                <li key={s}>◇ {s}</li>
              ))}
            </ul>
            <p className="mt-5 text-xs">
              No live market research service is connected in this prototype.
            </p>
          </section>
        </>
      )}
      {tab === "team" && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            {profileCard("team")}
            <div className="rounded-2xl border border-gold/40 bg-gold-soft p-6">
              <p className="eyebrow text-gold-deep">Capabilities, not headcount</p>
              <h2 className="mt-3 font-display text-xl">You don't have to do it all.</h2>
              <p className="mt-3 text-sm leading-relaxed">
                Name what you can do yourself, where AI might support you and what needs human
                expertise.
              </p>
              <Button asChild variant="gold" className="mt-5">
                <Link to="/mentor">
                  Find my missing piece
                  <Sparkles />
                </Link>
              </Button>
            </div>
          </div>
        </>
      )}
      {tab === "finance" && (
        <>
          <p className="mb-5 rounded-xl border border-gold/40 bg-gold-soft p-4 text-xs leading-relaxed">
            Illustrative scenarios only. Sample figures are not actual revenue or business results.
            USD is used for this demo.
          </p>
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-xl">Make the numbers yours.</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {(
                  [
                    { key: "price", label: "Price", suffix: "USD / customer" },
                    { key: "customers", label: "Monthly customers", suffix: "Customers" },
                    { key: "fixed", label: "Fixed monthly costs", suffix: "USD / month" },
                    {
                      key: "variable",
                      label: "Variable cost per customer",
                      suffix: "USD / customer",
                    },
                  ] as const
                ).map(({ key, label, suffix }) => (
                  <div key={key}>
                    <Label htmlFor={`finance-${key}`}>{label}</Label>
                    <Input
                      id={`finance-${key}`}
                      type="number"
                      min="0"
                      step={key === "customers" ? "1" : "0.01"}
                      value={project.finance[key]}
                      onChange={(e) => {
                        const n = Number(e.target.value);
                        updateProject(project.id, (p) => ({
                          ...p,
                          finance: {
                            ...p.finance,
                            [key]: Number.isFinite(n)
                              ? Math.max(0, key === "customers" ? Math.floor(n) : n)
                              : 0,
                          },
                        }));
                      }}
                      className="mt-2"
                    />
                    <p className="mt-1 text-[10px] text-muted-foreground">{suffix}</p>
                  </div>
                ))}
              </div>
            </section>
            <section className="surface-emerald rounded-2xl p-6">
              <p className="eyebrow text-gold">Illustrative monthly scenario</p>
              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                {[
                  { label: "Monthly revenue", value: money(f.revenue) },
                  { label: "Contribution per customer", value: money(f.contribution) },
                  { label: "Operating result", value: money(f.operatingResult) },
                  {
                    label: "Break-even customer count",
                    value:
                      f.breakEvenCustomers === null
                        ? "Not achievable"
                        : String(f.breakEvenCustomers),
                  },
                ].map((r) => (
                  <div key={r.label}>
                    <dt className="text-xs text-champagne">{r.label}</dt>
                    <dd className="mt-2 font-display text-3xl text-gold" data-testid={r.label}>
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
          {f.nonPositiveContribution && (
            <div
              role="alert"
              className="mt-5 flex gap-3 rounded-xl border border-rose/50 bg-rose-soft p-5 text-sm text-rose-deep"
            >
              <TriangleAlert className="size-5 shrink-0" />
              <p>
                <strong>Nonpositive contribution.</strong> Each customer adds no money toward fixed
                costs. Increase the price or reduce variable cost before relying on a break-even
                count.
              </p>
            </div>
          )}
        </>
      )}
      {tab === "assumptions" && (
        <>
          <div className="mb-5 flex justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Make your guesses visible. Then decide how to test them.
            </p>
            <Button size="sm" variant="gold" onClick={() => setNewAssumption(true)}>
              <Plus />
              Add assumption
            </Button>
          </div>
          <div className="space-y-4">
            {project.assumptions.map((a) => (
              <article key={a.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_160px_170px]">
                  <div>
                    <p className="eyebrow text-gold-deep">Assumption</p>
                    <p className="mt-2 text-sm font-medium">{a.text}</p>
                  </div>
                  <div>
                    <Label>Importance</Label>
                    <Select
                      value={a.importance}
                      onValueChange={(v) =>
                        updateProject(project.id, (p) => ({
                          ...p,
                          assumptions: p.assumptions.map((x) =>
                            x.id === a.id ? { ...x, importance: v as typeof a.importance } : x,
                          ),
                        }))
                      }
                    >
                      <SelectTrigger aria-label={`Importance for ${a.text}`} className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["High", "Medium", "Low"].map((v) => (
                          <SelectItem key={v} value={v}>
                            {v}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Evidence status</Label>
                    <Select
                      value={a.evidence}
                      onValueChange={(v) =>
                        updateProject(project.id, (p) => ({
                          ...p,
                          assumptions: p.assumptions.map((x) =>
                            x.id === a.id ? { ...x, evidence: v as typeof a.evidence } : x,
                          ),
                        }))
                      }
                    >
                      <SelectTrigger aria-label={`Evidence for ${a.text}`} className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["Not tested", "Testing", "Supported", "Contradicted"].map((v) => (
                          <SelectItem key={v} value={v}>
                            {v}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor={`experiment-${a.id}`}>Proposed experiment</Label>
                    <Textarea
                      id={`experiment-${a.id}`}
                      className="mt-2"
                      value={a.experiment}
                      onChange={(e) =>
                        updateProject(project.id, (p) => ({
                          ...p,
                          assumptions: p.assumptions.map((x) =>
                            x.id === a.id ? { ...x, experiment: e.target.value } : x,
                          ),
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor={`next-${a.id}`}>Next action</Label>
                    <Textarea
                      id={`next-${a.id}`}
                      className="mt-2"
                      value={a.nextAction}
                      onChange={(e) =>
                        updateProject(project.id, (p) => ({
                          ...p,
                          assumptions: p.assumptions.map((x) =>
                            x.id === a.id ? { ...x, nextAction: e.target.value } : x,
                          ),
                        }))
                      }
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            Changing a status is your own record, not independent verification by HyperShark. Demo
            entries remain fictional.
          </p>
        </>
      )}
      {tab === "documents" && (
        <div className="rounded-2xl border border-border bg-card p-7">
          <FileText className="size-8 text-gold-deep" />
          <h2 className="mt-4 font-display text-xl">Your work, in a useful form.</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The Nourish Opportunity Report is ready to read and print. Explore other chapter
            resources in the library.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="gold">
              <Link to="/report">Opportunity Report</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/library">Resource Library</Link>
            </Button>
          </div>
        </div>
      )}
      <Dialog open={Boolean(edit)} onOpenChange={(o) => !o && setEdit(null)}>
        <DialogContent>
          <DialogTitle className="font-display text-xl">{edit?.title}</DialogTitle>
          <DialogDescription>
            Keep it clear and specific. You can change this as you learn.
          </DialogDescription>
          <Textarea
            aria-label="Edit business block"
            className="min-h-40"
            value={edit?.value ?? ""}
            onChange={(e) => setEdit((p) => (p ? { ...p, value: e.target.value } : null))}
          />
          {edit?.kind === "profile" && (
            <Select
              value={edit.status}
              onValueChange={(v) => setEdit((p) => (p ? { ...p, status: v as Status } : null))}
            >
              <SelectTrigger aria-label="Information status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["decision", "assumption", "risk", "evidence", "unexplored"].map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setEdit(null)}>
              Cancel
            </Button>
            <Button
              variant="gold"
              onClick={() => {
                if (!edit) return;
                if (edit.kind === "canvas")
                  updateProject(project.id, (p) => ({
                    ...p,
                    canvas: { ...p.canvas, [edit.key]: edit.value.trim() },
                  }));
                else
                  updateProject(project.id, (p) => ({
                    ...p,
                    profile: {
                      ...p.profile,
                      [edit.key]: { value: edit.value.trim(), status: edit.status },
                    },
                  }));
                setEdit(null);
              }}
            >
              Save changes
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Evidence labels are your own record, not independent verification.
          </p>
        </DialogContent>
      </Dialog>
      <Dialog open={newAssumption} onOpenChange={setNewAssumption}>
        <DialogContent>
          <DialogTitle className="font-display text-xl">Add an assumption</DialogTitle>
          <DialogDescription>What must be true for your business to work?</DialogDescription>
          <Label htmlFor="new-assumption">Assumption</Label>
          <Textarea
            id="new-assumption"
            value={assumptionText}
            onChange={(e) => setAssumptionText(e.target.value)}
          />
          <Label htmlFor="new-experiment">Proposed experiment</Label>
          <Textarea
            id="new-experiment"
            value={experiment}
            onChange={(e) => setExperiment(e.target.value)}
          />
          <Button
            variant="gold"
            disabled={!assumptionText.trim()}
            onClick={() => {
              updateProject(project.id, (p) => ({
                ...p,
                assumptions: [
                  ...p.assumptions,
                  {
                    id: `a-${Date.now()}`,
                    text: assumptionText.trim(),
                    importance: "High",
                    evidence: "Not tested",
                    experiment: experiment.trim(),
                    nextAction: "",
                  },
                ],
              }));
              setNewAssumption(false);
              setAssumptionText("");
              setExperiment("");
            }}
          >
            Add assumption
          </Button>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
