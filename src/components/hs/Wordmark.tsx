import { cn } from "@/lib/utils";

/** Temporary typographic wordmark; the official logo assets replace this later. */
export function Wordmark({
  className,
  compact = false,
  tone = "light",
}: {
  className?: string;
  compact?: boolean;
  tone?: "light" | "dark";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)} aria-label="HyperShark">
      <span aria-hidden className="flex flex-col gap-[3px]">
        <span className="h-[2px] w-5 rounded-full bg-gold" />
        <span className="h-[2px] w-3.5 rounded-full bg-gold/80" />
        <span className="h-[2px] w-2 rounded-full bg-gold/60" />
      </span>
      {!compact && (
        <span
          aria-hidden
          className={cn(
            "font-display text-[15px] leading-[1.05] tracking-[0.08em]",
            tone === "light" ? "text-soft-white" : "text-emerald",
          )}
        >
          HYPER
          <br />
          SHARK
        </span>
      )}
    </span>
  );
}
