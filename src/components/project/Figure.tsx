import Unveil from "@/components/motion/Unveil";
import InViewVideo from "@/components/work/InViewVideo";
import type { Media } from "@/lib/types";

export type FigureWidth = "bleed" | "wide" | "inset";

/** Footage gets the full page, diagrams the page margins, small or tall media the text column. */
export function widthFor(media: Media): FigureWidth {
  const ratio = media.width / media.height;
  if (ratio < 1.3) return "inset";
  if (media.kind === "video") return ratio >= 1.6 && media.width >= 1200 ? "bleed" : "wide";
  return ratio >= 1.45 && media.width >= 1000 ? "wide" : "inset";
}

const SIZES: Record<FigureWidth, string> = {
  bleed: "100vw",
  wide: "(min-width: 1560px) 1450px, 94vw",
  inset: "(min-width: 1024px) 720px, 94vw",
};

function Caption({ text, className = "" }: { text?: string; className?: string }) {
  if (!text) return null;
  return <figcaption className={`mt-4 max-w-[60ch] text-[16px] leading-relaxed text-soft ${className}`}>{text}</figcaption>;
}

export default function Figure({ media, width = widthFor(media) }: { media: Media; width?: FigureWidth }) {
  const body = <InViewVideo media={media} sizes={SIZES[width]} />;
  if (width === "bleed") {
    // Opaque and raised, so it passes over the chapter index
    return (
      <figure className="relative z-10 bg-page pb-14 pt-px">
        <Unveil>{body}</Unveil>
        <div className="wrap">
          <Caption text={media.caption} />
        </div>
      </figure>
    );
  }
  if (width === "wide") {
    return (
      <figure className="relative z-10 bg-page pb-14">
        <div className="wrap">
          {body}
          <Caption text={media.caption} />
        </div>
      </figure>
    );
  }
  return (
    <figure className="wrap grid lg:grid-cols-12 lg:gap-x-12">
      <div className="lg:col-span-7 lg:col-start-5">
        <div className="mx-auto lg:mx-0" style={{ maxWidth: media.width }}>
          {body}
        </div>
        <Caption text={media.caption} />
      </div>
    </figure>
  );
}
