import { Check, Pencil, Sparkles, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FIELD_LABELS } from "@/lib/data";
import { useStore } from "@/lib/store";
import type { Proposal } from "@/lib/types";

import { StatusBadge } from "./StatusBadge";

/** A profile update proposed by the mentor. The founder accepts, edits or rejects it. */
export function ProposalCard({
  proposal,
  onAccept,
  onReject,
}: {
  proposal: Proposal;
  onAccept: (value: string) => void;
  onReject: () => void;
}) {
  const { tr } = useStore();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(proposal.value);
  const label = FIELD_LABELS[proposal.field];

  return (
    <div
      data-testid="proposal-card"
      className="animate-rise rounded-2xl border border-gold/50 bg-soft-white p-4 shadow-soft sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow flex items-center gap-1.5 text-gold-deep">
          <Sparkles aria-hidden className="size-3.5" />
          {tr("Proposed profile update", "Actualización propuesta")}
        </p>
        <StatusBadge status={proposal.status} />
      </div>
      <h3 className="mt-3 text-[13px] font-semibold tracking-wide">{tr(label.en, label.es)}</h3>
      {editing ? (
        <Textarea
          aria-label={tr("Edit the proposed text", "Edita el texto propuesto")}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-2 min-h-24 bg-background"
          autoFocus
        />
      ) : (
        <p className="mt-1 text-[15px] leading-relaxed">{value}</p>
      )}
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{proposal.rationale}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="gold" size="sm" onClick={() => onAccept(value)} disabled={value.trim().length === 0}>
          <Check aria-hidden />
          {editing ? tr("Save and accept", "Guardar y aceptar") : tr("Accept", "Aceptar")}
        </Button>
        {!editing && (
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
            <Pencil aria-hidden />
            {tr("Edit", "Editar")}
          </Button>
        )}
        <Button variant="ghost" size="sm" onClick={onReject}>
          <X aria-hidden />
          {tr("Reject", "Rechazar")}
        </Button>
      </div>
    </div>
  );
}
