import { Check } from "lucide-react";

import { CHAPTERS, chapterStatus } from "@/lib/data";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The four chapter markers joined by a gold path, for dark emerald surfaces. */
export function JourneyPath({ project, className }: { project: Project; className?: string }) {
  return (
    <ol className={cn("relative grid grid-cols-4", className)}>
      <span aria-hidden className="absolute top-[15px] right-[12.5%] left-[12.5%] border-t border-dashed border-gold/50" />
      {CHAPTERS.map((chapter, i) => {
        const status = chapterStatus(project, i);
        return (
          <li key={chapter.id} className="relative flex flex-col items-center gap-2 text-center">
            <span
              className={cn(
                "relative z-10 flex size-8 items-center justify-center rounded-full border text-[11px] font-semibold",
                status === "completed" && "border-gold bg-gold text-emerald-deep",
                status === "current" && "border-gold bg-emerald-deep text-gold ring-4 ring-gold/25",
                status === "upcoming" && "border-champagne/40 bg-emerald-deep text-champagne/70",
              )}
            >
              {status === "completed" ? <Check aria-hidden className="size-4" /> : chapter.number}
            </span>
            <span className={cn("text-[11px] font-semibold tracking-[0.14em] uppercase sm:text-xs", status === "upcoming" ? "text-champagne/70" : "text-ivory")}>
              <span className="sr-only">{chapter.number} </span>
              {chapter.title}
              <span className="sr-only">
                {status === "completed" ? " (completed)" : status === "current" ? " (current chapter)" : " (upcoming)"}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
