import {
  Building2,
  Coins,
  Compass,
  FlaskConical,
  Lightbulb,
  ListChecks,
  Sparkles,
  Target,
  TrendingUp,
  TriangleAlert,
  UserRound,
  Users,
} from "lucide-react";

import { FIELD_LABELS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { FIELD_KEYS, type FieldKey, type Profile } from "@/lib/types";
import { cn } from "@/lib/utils";

import { StatusBadge } from "./StatusBadge";

const ICONS: Record<FieldKey, typeof Target> = {
  name: Building2,
  vision: Compass,
  customer: UserRound,
  problem: Target,
  solution: Lightbulb,
  valueProp: Sparkles,
  market: TrendingUp,
  revenue: Coins,
  team: Users,
  assumptions: FlaskConical,
  risks: TriangleAlert,
  experiments: ListChecks,
};

/** The Living Business Profile: fills in as the founder accepts the mentor's proposed updates. */
export function BusinessProfilePanel({
  profile,
  highlight = [],
  className,
}: {
  profile: Profile;
  /** Fields that were just accepted; they animate in, staggered in this order. */
  highlight?: FieldKey[];
  className?: string;
}) {
  const { tr } = useStore();
  const explored = FIELD_KEYS.filter((k) => profile[k].status !== "unexplored").length;
  const pct = Math.round((explored / FIELD_KEYS.length) * 100);

  return (
    <section aria-label={tr("Living Business Profile", "Perfil vivo del negocio")} className={cn("flex flex-col", className)}>
      <header className="border-b border-border px-5 py-4 sm:px-6">
        <p className="eyebrow text-gold-deep">{tr("Living Business Profile", "Perfil vivo del negocio")}</p>
        <div className="mt-1 flex items-end justify-between gap-3">
          <h2 className="font-display text-xl leading-tight">{profile.name.value || tr("Your business", "Tu negocio")}</h2>
          <p className="text-xs font-medium text-muted-foreground" data-testid="profile-count">
            {explored} {tr("of", "de")} {FIELD_KEYS.length} {tr("explored", "explorados")}
          </p>
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-ivory" role="presentation">
          <div className="h-full rounded-full bg-gold transition-[width] duration-700" style={{ width: `${pct}%` }} />
        </div>
      </header>
      <ul className="flex-1 divide-y divide-border/70 overflow-y-auto">
        {FIELD_KEYS.filter((k) => k !== "name").map((key) => {
          const field = profile[key];
          const Icon = ICONS[key];
          const label = FIELD_LABELS[key];
          const index = highlight.indexOf(key);
          const filled = field.status !== "unexplored";
          return (
            <li
              key={`${key}-${index >= 0 ? field.value : "still"}`}
              data-testid={`profile-${key}`}
              className={cn("px-5 py-3.5 sm:px-6", index >= 0 && "animate-profile-in")}
              style={index >= 0 ? { animationDelay: `${index * 220}ms` } : undefined}
            >
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <span
                  className={cn(
                    "mt-0.5 flex size-8 items-center justify-center rounded-full border",
                    filled ? "border-gold/50 bg-gold-soft text-gold-deep" : "border-dashed border-border text-muted-foreground",
                  )}
                >
                  <Icon aria-hidden className="size-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <h3 className="text-[13px] font-semibold tracking-wide">{tr(label.en, label.es)}</h3>
                    <StatusBadge status={field.status} />
                  </div>
                  <p className={cn("mt-1 text-sm leading-relaxed", filled ? "text-foreground" : "text-muted-foreground italic")}>
                    {filled ? field.value : tr("Waiting for your conversation.", "A la espera de tu conversación.")}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
