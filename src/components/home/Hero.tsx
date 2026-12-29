"use client";

import { useRef } from "react";
import Button from "@/components/ui/Button";
import LineReveal from "@/components/motion/LineReveal";
import Runner from "./Runner";
import { intro } from "@/lib/profile";

export default function Hero() {
  const track = useRef<HTMLElement>(null);
  return (
    <section
      ref={track}
      aria-labelledby="hero-title"
      className="relative flex h-[calc(100dvh-64px)] min-h-[580px] flex-col overflow-hidden bg-page"
    >
      <h1 id="hero-title" aria-label="Shivanshu Aryan" className="wrap display t-hero pt-[0.17em] leading-[0.86]!">
        <LineReveal as="span" lines={["Shivanshu"]} />
        <LineReveal as="span" lines={["Aryan"]} delay={0.12} className="sm:pl-[34%]" />
      </h1>
      <Runner track={track} />
      <div className="wrap relative mt-8 lg:mt-auto lg:pb-14">
        <p className="lede max-w-[21ch]">{intro}</p>
        <Button href="/#work" className="mt-7">
          See the work
        </Button>
      </div>
    </section>
  );
}
