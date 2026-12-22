import { Compass } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function MentorAvatar({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full border border-gold/60 bg-emerald-deep",
        size === "md" ? "size-10" : "size-8",
      )}
    >
      <span className="flex flex-col items-start gap-[2px]">
        <span className="h-[2px] w-3.5 rounded-full bg-gold" />
        <span className="h-[2px] w-2.5 rounded-full bg-gold/80" />
        <span className="h-[2px] w-1.5 rounded-full bg-gold/60" />
      </span>
    </span>
  );
}

export function MentorBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex animate-rise items-start gap-3">
      <MentorAvatar size="sm" />
      <div className="max-w-[min(34rem,85%)] rounded-2xl rounded-tl-sm border border-border bg-soft-white px-4 py-3 text-[15px] leading-relaxed shadow-soft">
        {children}
      </div>
    </div>
  );
}

export function FounderBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex animate-rise justify-end">
      <div className="max-w-[min(32rem,85%)] rounded-2xl rounded-tr-sm bg-emerald px-4 py-3 text-[15px] leading-relaxed text-soft-white">
        {children}
      </div>
    </div>
  );
}

export function DiscoveryCard({ title, children, label = "Discovery" }: { title: string; children: ReactNode; label?: string }) {
  return (
    <div className="ml-11 animate-rise rounded-2xl border border-rose/30 bg-rose-soft p-4 sm:p-5">
      <p className="eyebrow flex items-center gap-1.5 text-rose-deep">
        <Compass aria-hidden className="size-3.5" />
        {label}
      </p>
      <h3 className="mt-2 font-display text-base">{title}</h3>
      <div className="mt-1 font-serif text-xl leading-snug text-emerald italic">{children}</div>
    </div>
  );
}

export function TypingDots({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3" role="status" aria-label={label}>
      <MentorAvatar size="sm" />
      <span className="flex gap-1 rounded-2xl border border-border bg-soft-white px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-1.5 animate-dot rounded-full bg-gold-deep" style={{ animationDelay: `${i * 160}ms` }} />
        ))}
      </span>
    </div>
  );
}

export function SimulatedBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold-soft px-2.5 py-1 text-[11px] font-semibold text-gold-deep">
      <span aria-hidden className="size-1.5 rounded-full bg-gold-deep" />
      {children}
    </span>
  );
}
