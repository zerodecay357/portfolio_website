"use client";

import { useEffect, useState } from "react";

/** Contents list that follows the reader and marks the chapter on screen. */
export default function ChapterIndex({ chapters }: { chapters: { id: string; heading: string }[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    // A chapter is current while it crosses a line a third of the way down
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-33% 0px -66% 0px" },
    );
    chapters.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [chapters]);

  return (
    <nav aria-label="Chapters" className="pointer-events-auto w-[21%]">
      <ol>
        {chapters.map(({ id, heading }) => {
          const on = current === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`relative flex min-h-11 items-center py-2 text-[16px] leading-snug transition-[color,padding] duration-500 ease-out hover:text-green ${on ? "pl-8 font-medium text-ink" : "text-soft"}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 h-px w-5 origin-left bg-green transition-transform duration-500 ease-out ${on ? "scale-x-100" : "scale-x-0"}`}
                />
                {heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
