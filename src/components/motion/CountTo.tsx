"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** A number that runs from one real value to another when first seen. */
export default function CountTo({
  from = 0,
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.8,
}: {
  from?: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const format = (v: number) =>
    prefix + v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

  useEffect(() => {
    if (!seen || reduce || !ref.current) return;
    const el = ref.current;
    const write = (v: number) => {
      el.textContent = format(v);
    };
    const run = animate(from, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: write });
    return () => {
      run.stop();
      write(to);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduce, from, to, duration]);

  // The server renders the true value, so it is right without JavaScript.
  return (
    <span ref={ref} className="tabular-nums">
      {format(to)}
    </span>
  );
}
