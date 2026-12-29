"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Media frame that opens from a narrow crop to full width as it scrolls in,
 * so the footage feels like it is being uncovered. Reserve the aspect ratio
 * in `className` to avoid layout shift. globals.css opens it fully under
 * reduced motion, since the server has already rendered it closed.
 */
export default function Unveil({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 30%"] });
  const inset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const clipPath = useTransform(inset, (v) => `inset(${v * 0.6}% ${v}% ${v * 0.6}% ${v}%)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  return (
    <motion.div ref={ref} className={`unveil overflow-hidden ${className}`} style={reduce ? undefined : { clipPath }}>
      <motion.div className="h-full w-full" style={reduce ? undefined : { scale }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
