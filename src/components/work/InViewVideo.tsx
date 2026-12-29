"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotionPref } from "@/components/three/hooks";
import type { Media } from "@/lib/types";
import PauseButton from "./PauseButton";

const MAX_UNPAUSABLE = 5; // seconds; longer loops need a pause control

/**
 * One piece of media in a frame that reserves its own aspect ratio. Video is
 * muted, loops, and plays only on screen, until the visitor pauses it. Under
 * reduced motion it never autoplays and shows native controls instead.
 */
export default function InViewVideo({
  media,
  className = "",
  sizes = "100vw",
}: {
  media: Media;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-page ${className}`}
      style={{ aspectRatio: `${media.width} / ${media.height}` }}
    >
      {media.kind === "image" ? (
        <Image src={media.src} alt={media.alt} fill sizes={sizes} className="object-contain mix-blend-darken" />
      ) : (
        <Loop key={media.src} media={media} />
      )}
    </div>
  );
}

function Loop({ media }: { media: Media }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotionPref();
  const held = useRef(false); // paused by the visitor, so scrolling must not restart it
  const [playing, setPlaying] = useState(false);
  const [long, setLong] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Metadata can arrive before React attaches its handlers
    if (el.duration > MAX_UNPAUSABLE) setLong(true);
    if (reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // play() rejects if the browser blocks it; the poster stays
        if (entry.isIntersecting && !held.current) el.play().catch(() => {});
        else if (!entry.isIntersecting) el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, [reduce]);

  const toggle = () => {
    const el = ref.current!;
    held.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={media.src}
        poster={media.poster}
        aria-label={media.alt}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        controls={reduce}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => setLong(e.currentTarget.duration > MAX_UNPAUSABLE)}
      />
      {long && !reduce && <PauseButton playing={playing} what="video" onClick={toggle} />}
    </>
  );
}
