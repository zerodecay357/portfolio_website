"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Headline whose lines rise out of a mask, once, when it enters the screen.
 * Pass the lines explicitly; keep them short enough not to wrap.
 */
export default function LineReveal({
  lines,
  as = "h2",
  className = "",
  id,
  delay = 0,
}: {
  lines: string[];
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  id?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      className={`flex flex-col ${className}`}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.09, delayChildren: delay }}
    >
      {lines.map((line, i) => (
        // the padding keeps ascenders and descenders inside the mask
        <span key={i} className="-mb-[0.2em] -mt-[0.2em] block overflow-hidden pb-[0.2em] pt-[0.2em]">
          <motion.span
            className="block"
            variants={{ hidden: { y: "140%" }, shown: { y: 0 } }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}{" "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
