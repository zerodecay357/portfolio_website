"use client";

import { Pause, Play } from "@phosphor-icons/react";

/** Stops anything that moves by itself. Sits in the corner of its frame. */
export default function PauseButton({
  playing,
  what,
  onClick,
}: {
  playing: boolean;
  what: string;
  onClick: () => void;
}) {
  const Icon = playing ? Pause : Play;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${playing ? "Pause" : "Play"} ${what}`}
      className="absolute bottom-0 right-0 flex h-12 w-12 items-center justify-center bg-page text-ink transition-colors duration-200 hover:text-green focus-visible:-outline-offset-4"
    >
      <Icon size={18} weight="fill" aria-hidden="true" />
    </button>
  );
}
