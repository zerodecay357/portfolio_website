"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Button from "@/components/ui/Button";
import LineReveal from "@/components/motion/LineReveal";

const GAITS = [
  { id: "rolling", name: "Roll", text: "At low speed the legs stay planted and the wheels do the work." },
  { id: "bound", name: "Bound", text: "Faster, the legs join in, left and right moving together." },
  { id: "gallop", name: "Gallop", text: "Near the limit the whole body stretches and gathers with every stride." },
];

/** One robot, three gaits. Scrolling is the throttle. */
export default function Gaits() {
  const ref = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [near, setNear] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(2, Math.floor(v * 3))));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "20%" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (near && !reduce && !paused && i === active) v.play().catch(() => {});
      else v.pause();
    });
  }, [active, near, reduce, paused]);

  // A click moves the page to that gait, so scroll position stays the truth.
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * (i + 0.5)) / 3, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section ref={ref} id="work" aria-labelledby="xterra-title" className="relative h-[360vh]">
      <div className="sticky top-16 flex h-[calc(100dvh-64px)] min-h-[600px] flex-col">
        <div className="wrap pb-6 pt-8 lg:pb-8">
          <LineReveal id="xterra-title" lines={["One robot, three ways to run"]} className="display t-section" />
          <p className="mt-3 text-soft">xTerra, a four-legged robot on wheels. Simulation, at half speed.</p>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden bg-page">
          {GAITS.map((g, i) => (
            <motion.div
              key={g.id}
              className="absolute inset-0"
              style={{ zIndex: i }}
              initial={false}
              animate={{ clipPath: i <= active ? "inset(0 0 0 0%)" : "inset(0 0 0 100%)" }}
              transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <video
                ref={(v) => {
                  videos.current[i] = v;
                }}
                src={`/media/xterra/${g.id}.mp4`}
                poster={`/media/xterra/${g.id}.jpg`}
                muted
                loop
                playsInline
                preload={i === 0 ? "metadata" : "none"}
                aria-label={`Simulation of the wheeled-legged robot: ${g.name.toLowerCase()}`}
                className="h-full w-full object-cover"
              />
            </motion.div>
          ))}
        </div>
        <div className="wrap grid gap-x-12 gap-y-3 py-6 lg:grid-cols-[auto_1fr_auto] lg:items-end lg:py-8">
          <div className="-ml-2 flex" role="group" aria-label="Gait">
            {GAITS.map((g, i) => (
              <button
                key={g.id}
                type="button"
                onClick={() => go(i)}
                aria-pressed={i === active}
                className={`title min-h-11 px-2 text-[clamp(1.9rem,4.4vw,4rem)] transition-colors duration-300 ${
                  i === active ? "text-green" : "text-soft/80 hover:text-ink"
                }`}
              >
                {g.name}
              </button>
            ))}
          </div>
          <p className="min-h-[4.8em] max-w-[52ch] text-soft sm:min-h-[3.2em]" aria-live="polite">
            {GAITS[active].text}
          </p>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 text-[16px] font-medium">
              <span className="link">{paused ? "Play" : "Pause"}</span>
            </button>
            <Button href="/projects/xterra">Read about xTerra</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
