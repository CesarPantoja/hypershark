import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Maximize, Play, Printer } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import portrait from "@/assets/founder-welcome.jpg.asset.json";
import horizon from "@/assets/horizon.jpg.asset.json";
import { Wordmark } from "@/components/hs/Wordmark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
export const Route = createFileRoute("/pitch")({
  head: () => ({
    meta: [
      { title: "HyperShark — Hackathon Pitch" },
      {
        name: "description",
        content:
          "Five slides: the wish, the problem, the solution, the magic moment and the vision.",
      },
      { property: "og:title", content: "HyperShark — Hackathon Pitch" },
      {
        property: "og:description",
        content: "Your first business doesn’t have to be a solo journey.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pitch,
});
function Pitch() {
  const [slide, setSlide] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setSlide((s) => Math.min(4, s + 1));
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSlide((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-emerald-deep p-3 sm:p-8 pitch-deck print:block print:min-h-0 print:bg-soft-white print:p-0">
      <header className="mb-5 flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 print:hidden">
        <Wordmark />
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline-gold"
            size="sm"
            onClick={() => {
              if (!document.fullscreenElement)
                void document.documentElement
                  .requestFullscreen()
                  .catch(() =>
                    toast.error(
                      "Fullscreen is not available here. Open the published app in a new tab.",
                    ),
                  );
              else void document.exitFullscreen();
            }}
          >
            <Maximize />
            Fullscreen
          </Button>
          <Button variant="outline-gold" size="sm" onClick={() => window.print()}>
            <Printer />
            Print / Save as PDF
          </Button>
          <Button asChild variant="ivory" size="sm">
            <Link to="/dashboard">Return to application</Link>
          </Button>
        </div>
      </header>
      <div className="w-full max-w-[1280px] print:max-w-none">
        {[0, 1, 2, 3, 4].map((i) => (
          <section
            key={i}
            aria-label={`Slide ${i + 1}`}
            className={cn(
              "pitch-slide relative aspect-video w-full overflow-hidden rounded-2xl shadow-lift print:block",
              i !== slide && "hidden",
              i === 1 || i === 3 ? "bg-ivory text-emerald" : "surface-emerald",
            )}
          >
            <div className="absolute inset-0 flex flex-col p-[5%]">
              <div className="flex items-center justify-between">
                <Wordmark tone={i === 1 || i === 3 ? "dark" : "light"} />
                <span
                  className={cn(
                    "eyebrow text-[clamp(7px,1vw,12px)]",
                    i === 1 || i === 3 ? "text-gold-deep" : "text-gold",
                  )}
                >
                  {["The wish", "The problem", "The solution", "The magic moment", "The vision"][i]}{" "}
                  · 0{i + 1}
                </span>
              </div>
              {i === 0 && (
                <>
                  <img
                    src={portrait.url}
                    alt=""
                    width="1152"
                    height="1440"
                    fetchPriority="high"
                    className="absolute inset-y-0 right-0 h-full w-[39%] object-cover opacity-65 mask-l-from-20%"
                  />
                  <div className="relative mt-[5%] max-w-[68%]">
                    <p className="eyebrow text-gold">HyperShark</p>
                    <h1 className="mt-[3%] font-display text-[clamp(16px,3.5vw,47px)] leading-[1.12]">
                      Your first business doesn't have to be a solo journey.
                    </h1>
                    <span className="gold-rule mt-[4%]" />
                    <p className="mt-[4%] font-serif text-[clamp(12px,2.1vw,29px)] leading-snug text-ivory italic">
                      “As a first-time woman founder in the AI era, I wish I could turn my idea into
                      a real business without having to figure everything out on my own.”
                    </p>
                    <p className="eyebrow mt-[4%] text-gold">HyperShark grants this wish.</p>
                  </div>
                </>
              )}
              {i === 1 && (
                <div className="mt-[6%]">
                  <h2 className="max-w-[75%] font-display text-[clamp(17px,3.6vw,49px)] leading-tight">
                    Starting a business can be overwhelming.
                  </h2>
                  <div className="mt-[5%] grid grid-cols-2 gap-x-[8%] gap-y-6">
                    {[
                      "Fragmented entrepreneurship education.",
                      "Limited access to personalized guidance.",
                      "Uncertainty about where to begin.",
                      "Difficulty turning ideas into action.",
                    ].map((t, n) => (
                      <div key={t} className="flex items-start gap-4">
                        <span className="font-display text-[clamp(14px,2.7vw,35px)] text-gold-deep">
                          0{n + 1}
                        </span>
                        <p className="max-w-[90%] text-[clamp(9px,1.65vw,21px)] leading-relaxed">
                          {t}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-[5%] font-serif text-[clamp(12px,2.3vw,31px)] text-muted-foreground italic">
                    The ambition is there. The path isn't.
                  </p>
                </div>
              )}
              {i === 2 && (
                <div className="mt-[5%]">
                  <h2 className="font-display text-[clamp(18px,3.7vw,50px)]">Meet HyperShark.</h2>
                  <p className="mt-[3%] max-w-[80%] text-[clamp(10px,1.85vw,25px)] leading-relaxed text-ivory">
                    An AI-powered entrepreneurial companion that helps women learn by building their
                    own businesses.
                  </p>
                  <div className="relative mt-[7%] grid grid-cols-4 gap-[3%]">
                    <span className="absolute top-[25%] right-[12%] left-[12%] border-t border-dashed border-gold/50" />
                    {["Discover", "Assemble", "Imagine", "Create"].map((c, n) => (
                      <div key={c} className="relative text-center">
                        <span className="relative mx-auto flex size-[clamp(26px,5vw,65px)] items-center justify-center rounded-full border border-gold bg-emerald-deep font-display text-[clamp(10px,1.8vw,24px)] text-gold">
                          0{n + 1}
                        </span>
                        <h3 className="mt-4 font-display text-[clamp(10px,1.8vw,24px)]">{c}</h3>
                      </div>
                    ))}
                  </div>
                  <p className="mt-[6%] text-center font-serif text-[clamp(11px,2.2vw,29px)] text-champagne italic">
                    Not a course. Not a generic chatbot. Your founder adventure.
                  </p>
                </div>
              )}
              {i === 3 && (
                <div className="mt-[4%]">
                  <h2 className="font-display text-[clamp(17px,3.1vw,42px)] leading-tight">
                    From an idea to an actionable business concept.
                  </h2>
                  <div className="mt-[4%] grid grid-cols-[1fr_auto_1.3fr] items-center gap-[4%]">
                    <div className="rounded-xl border border-border bg-soft-white p-[8%]">
                      <p className="eyebrow text-gold-deep">Before</p>
                      <p className="mt-4 font-serif text-[clamp(12px,2.2vw,28px)] italic">
                        “I want to help busy women eat healthier, but I have no idea where to
                        start.”
                      </p>
                    </div>
                    <ArrowRight className="size-7 text-gold-deep" />
                    <div className="rounded-xl border border-gold/40 bg-gold-soft p-[6%]">
                      <p className="eyebrow text-gold-deep">After · Nourish</p>
                      <ul className="mt-3 space-y-2 text-[clamp(8px,1.25vw,16px)]">
                        <li>Defined customer hypothesis.</li>
                        <li>Identified problem and proposed solution.</li>
                        <li>Potential subscription revenue model.</li>
                        <li>Key assumption and affordable experiment.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-[3%] flex items-center justify-between gap-4">
                    <p className="text-[clamp(7px,1vw,13px)] text-muted-foreground">
                      Fictional demo · Simulated AI · Hypotheses, not validated demand
                    </p>
                    <Button asChild variant="gold" className="print:hidden">
                      <Link to="/demo">
                        <Play />
                        Launch live demo
                      </Link>
                    </Button>
                  </div>
                </div>
              )}
              {i === 4 && (
                <>
                  <img
                    src={horizon.url}
                    alt=""
                    width="1792"
                    height="1008"
                    className="absolute inset-0 size-full object-cover opacity-15"
                    loading="lazy"
                  />
                  <div className="relative mt-[4%]">
                    <h2 className="font-display text-[clamp(22px,4vw,55px)]">
                      Learn. Build. Grow.
                    </h2>
                    <div className="mt-[4%] grid grid-cols-3 gap-[5%]">
                      {[
                        { n: "SHARKIES", s: "Explore entrepreneurship." },
                        { n: "SHARKS", s: "Build a business." },
                        { n: "HYPERSHARK", s: "An intelligent lifelong founder companion." },
                      ].map((v) => (
                        <div key={v.n} className="border-t border-gold/50 pt-4">
                          <h3 className="font-display text-[clamp(9px,1.6vw,21px)] text-gold">
                            {v.n}
                          </h3>
                          <p className="mt-2 text-[clamp(8px,1.25vw,17px)] text-champagne">{v.s}</p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-[5%] max-w-[93%] font-serif text-[clamp(13px,2.25vw,31px)] leading-snug text-ivory italic">
                      “We're not just teaching women how to become entrepreneurs. We're helping them
                      become business owners.”
                    </p>
                    <p className="mt-[4%] text-[clamp(9px,1.45vw,20px)] font-semibold text-gold">
                      We're looking for our first pilot founders and strategic partners.
                    </p>
                  </div>
                </>
              )}
              <div className="absolute right-[5%] bottom-[4%] left-[5%] flex justify-between text-[clamp(6px,.8vw,11px)]">
                <span
                  className={i === 1 || i === 3 ? "text-muted-foreground" : "text-champagne/70"}
                >
                  HYPERSHARK · AI HACKATHON
                </span>
                <span className="text-gold-deep">0{i + 1} / 05</span>
              </div>
            </div>
          </section>
        ))}
      </div>
      <footer className="mt-5 flex w-full max-w-[1280px] items-center justify-between gap-3 print:hidden">
        <Button
          variant="outline-gold"
          size="sm"
          disabled={slide === 0}
          onClick={() => setSlide((s) => Math.max(0, s - 1))}
        >
          <ArrowLeft />
          Previous
        </Button>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={slide === i ? "step" : undefined}
              className={cn(
                "size-2.5 rounded-full transition",
                slide === i ? "bg-gold" : "bg-champagne/30",
              )}
            />
          ))}
        </div>
        <Button
          variant="outline-gold"
          size="sm"
          disabled={slide === 4}
          onClick={() => setSlide((s) => Math.min(4, s + 1))}
        >
          Next
          <ArrowRight />
        </Button>
      </footer>
      <p className="mt-4 text-center text-xs text-champagne/70 print:hidden">
        {ready
          ? "Use ← → arrow keys · Print → Save as PDF → Landscape · Background graphics on"
          : "Five-slide hackathon presentation"}
      </p>
    </div>
  );
}
