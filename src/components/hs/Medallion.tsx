import { Compass, Crown, FlaskConical, Gem, Lock, Puzzle, Scale, Search, Shield, Target, Telescope } from "lucide-react";
import { useId } from "react";

import type { Glyph } from "@/lib/data";
import { cn } from "@/lib/utils";

const GLYPHS: Record<Glyph, typeof Gem> = {
  gem: Gem,
  telescope: Telescope,
  search: Search,
  scale: Scale,
  flask: FlaskConical,
  compass: Compass,
  puzzle: Puzzle,
  crown: Crown,
  shield: Shield,
  target: Target,
};

/** Engraved gold medallion. Locked medallions are shown in muted champagne. */
export function Medallion({
  glyph,
  size = 96,
  locked = false,
  animate = false,
  className,
}: {
  glyph: Glyph;
  size?: number;
  locked?: boolean;
  animate?: boolean;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const Icon = locked ? Lock : GLYPHS[glyph];
  const rim = locked ? ["#E9DDD5", "#CDB8AB", "#B9A396"] : ["#F4D49A", "#CE8735", "#8F4F22"];
  const face = locked ? ["#F3E9E3", "#DDCBC0"] : ["#F7DDAA", "#C98232"];
  const ticks = Array.from({ length: 48 }, (_, i) => i);
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center", animate && "animate-medal", className)}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 120 120" width={size} height={size} className="absolute inset-0 drop-shadow-[0_8px_14px_rgba(20,33,35,0.28)]">
        <defs>
          <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={rim[0]} />
            <stop offset="0.5" stopColor={rim[1]} />
            <stop offset="1" stopColor={rim[2]} />
          </linearGradient>
          <radialGradient id={`${id}-face`} cx="0.35" cy="0.3" r="0.9">
            <stop offset="0" stopColor={face[0]} />
            <stop offset="1" stopColor={face[1]} />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="58" fill={`url(#${id}-rim)`} />
        {ticks.map((i) => (
          <line
            key={i}
            x1="60"
            y1="4.5"
            x2="60"
            y2="9"
            stroke={locked ? "#A8958A" : "#7A431C"}
            strokeWidth="1"
            opacity="0.55"
            transform={`rotate(${i * 7.5} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="47" fill={`url(#${id}-face)`} />
        <circle cx="60" cy="60" r="47" fill="none" stroke={locked ? "#B9A396" : "#8F4F22"} strokeWidth="1" opacity="0.7" />
        <circle cx="60" cy="60" r="41" fill="none" stroke={locked ? "#FFFFFF" : "#FBE7BF"} strokeWidth="0.8" strokeDasharray="1.5 3" opacity="0.9" />
        <path d="M22 44 A42 42 0 0 1 62 18" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity={locked ? 0.5 : 0.55} />
      </svg>
      <Icon
        className="relative"
        style={{
          width: size * 0.36,
          height: size * 0.36,
          color: locked ? "#8A786D" : "#5E3413",
          filter: "drop-shadow(0 1px 0 rgba(255,240,210,0.7))",
        }}
        strokeWidth={1.6}
      />
    </span>
  );
}
