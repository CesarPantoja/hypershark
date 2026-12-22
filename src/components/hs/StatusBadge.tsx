import { CheckCircle2, CircleDashed, Flag, FlaskConical, TriangleAlert } from "lucide-react";

import { STATUS_LABELS } from "@/lib/data";
import { useStore } from "@/lib/store";
import type { Status } from "@/lib/types";
import { cn } from "@/lib/utils";

const STYLES: Record<Status, { icon: typeof Flag; className: string }> = {
  evidence: { icon: CheckCircle2, className: "bg-emerald text-soft-white border-emerald" },
  assumption: { icon: FlaskConical, className: "bg-gold-soft text-gold-deep border-gold/40" },
  risk: { icon: TriangleAlert, className: "bg-rose-soft text-rose-deep border-rose/40" },
  decision: { icon: Flag, className: "bg-soft-white text-emerald border-emerald/40" },
  unexplored: { icon: CircleDashed, className: "bg-ivory text-muted-foreground border-border border-dashed" },
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const { tr } = useStore();
  const { icon: Icon, className: tone } = STYLES[status];
  const label = STATUS_LABELS[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none whitespace-nowrap",
        tone,
        className,
      )}
    >
      <Icon aria-hidden className="size-3 shrink-0" />
      {tr(label.en, label.es)}
    </span>
  );
}

export function StatusLegend({ className }: { className?: string }) {
  const all: Status[] = ["evidence", "assumption", "risk", "decision", "unexplored"];
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {all.map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  );
}
