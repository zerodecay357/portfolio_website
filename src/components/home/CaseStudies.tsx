import Link from "next/link";
import Unveil from "@/components/motion/Unveil";
import InViewVideo from "@/components/work/InViewVideo";
import { getProject } from "@/lib/projects";

function Item({ slug, className = "", big = false, drawn = false }: { slug: string; className?: string; big?: boolean; drawn?: boolean }) {
  const p = getProject(slug)!;
  return (
    <article className={className}>
      {drawn ? (
        // drawn on the page colour, so darken removes any trace of a frame
        <div className="mix-blend-darken">
          <InViewVideo media={p.lead!} />
        </div>
      ) : (
        <Unveil>
          <InViewVideo media={p.lead!} />
        </Unveil>
      )}
      <Link href={`/projects/${slug}`} className="group mt-6 block">
        <h3 className={`display ${big ? "t-section" : "t-item"}`}>
          <span className="link-quiet">{p.title}</span>
        </h3>
        <p className="mt-4 max-w-[52ch] text-[18px] text-soft">{p.oneLiner}</p>
      </Link>
    </article>
  );
}

// Four studies, four sizes. The order runs from hardware to theory to field.
export default function CaseStudies() {
  return (
    <section aria-label="Case studies" className="wrap grid gap-y-28 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-48">
      <Item slug="vit-fpga" big drawn className="lg:col-span-12" />
      <Item slug="apportionment-manipulation" drawn className="lg:col-span-7" />
      <Item slug="kfs-synth" drawn className="lg:col-span-5 lg:mt-64" />
      <Item slug="flying-hexapod" className="lg:col-span-8 lg:col-start-3" />
    </section>
  );
}
