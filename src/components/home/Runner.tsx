"use client";

import { useEffect, useRef } from "react";
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import run from "../../../public/media/xterra/run.json";

const src = (i: number) => `/media/xterra/run/${String(i).padStart(3, "0")}.webp`;

/**
 * The xTerra robot, cut out on white and multiplied onto the page. It sprints
 * in once on load and is then driven by scroll. The frame shown depends only
 * on the distance covered, so its wheels and feet never slide.
 */
export default function Runner({ track }: { track: React.RefObject<HTMLElement | null> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frames = useRef<HTMLImageElement[]>([]);
  const reduce = useReducedMotion();
  const entry = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end start"] });

  const draw = () => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const w = el.offsetWidth;
    const stage = el.parentElement!.offsetWidth;
    const rest = stage >= 1024 ? stage * 0.94 - w : (stage - w) / 2;
    // off the left edge, to its resting place, then off the right edge
    const x = -w * 1.05 + entry.get() * (rest + w * 1.05) + scrollYProgress.get() * (stage - rest + w * 0.1);
    el.style.transform = `translate3d(${x}px,0,0)`;
    const stride = run.strideBodyLengths * run.bodyFraction * w;
    const cycle = (((x / stride) % 1) + 1) % 1;
    const img = frames.current[Math.floor(cycle * run.frames) % run.frames];
    if (!img?.complete || !img.naturalWidth) return;
    ctx.clearRect(0, 0, el.width, el.height);
    ctx.drawImage(img, 0, 0, el.width, el.height);
  };

  useMotionValueEvent(entry, "change", draw);
  useMotionValueEvent(scrollYProgress, "change", draw);

  useEffect(() => {
    let alive = true;
    let sprint: { stop: () => void } | undefined;
    const list = Array.from({ length: run.frames }, (_, i) => {
      const img = new Image();
      img.src = src(i);
      return img;
    });
    frames.current = list;
    // Any frame that fails is skipped by draw()
    Promise.allSettled(list.map((i) => i.decode())).then(() => {
      if (!alive) return;
      if (reduce) entry.set(1);
      else sprint = animate(entry, 1, { duration: 2.6, ease: [0.22, 0.7, 0.2, 1] });
      draw();
    });
    window.addEventListener("resize", draw);
    return () => {
      alive = false;
      sprint?.stop();
      window.removeEventListener("resize", draw);
    };
    // draw reads refs and motion values only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, entry]);

  return (
    <canvas
      ref={canvas}
      width={run.width}
      height={run.height}
      role="img"
      aria-label="A white and violet robot with wheels on its four legs, sprinting from left to right"
      className="pointer-events-none absolute bottom-0 left-0 h-auto w-[136vw] mix-blend-multiply sm:w-[86vw] lg:w-[min(62vw,100vh)]"
      style={{ transform: "translate3d(-110%,0,0)" }}
    />
  );
}
