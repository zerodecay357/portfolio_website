import Link from "next/link";
import Unveil from "@/components/motion/Unveil";
import InViewVideo from "@/components/work/InViewVideo";
import { getProject } from "@/lib/projects";

/**
 * Every project reads the same way: its name and one sentence, then the
 * picture. On wide screens the name stays beside the picture as it passes.
 * `drawn` marks animations on the page colour, which have no frame to uncover.
 */
export default function ProjectRow({ slug, drawn = false }: { slug: string; drawn?: boolean }) {
  const p = getProject(slug)!;
  const media = <InViewVideo media={p.lead!} sizes="(min-width: 1024px) 62vw, 94vw" />;
  return (
    <article className="grid gap-x-12 gap-y-8 border-t border-rule py-12 lg:grid-cols-12 lg:py-20">
      <div className="lg:col-span-4">
        <Link href={`/projects/${slug}`} className="group block lg:sticky lg:top-28">
          <h3 className="title t-item">{p.title}</h3>
          <p className="mt-4 max-w-[44ch] text-[18px] text-soft">{p.oneLiner}</p>
          <span className="mt-4 inline-flex min-h-11 items-center font-medium">
            <span className="link">Read the case study</span>
          </span>
        </Link>
      </div>
      <div className="lg:col-span-8">
        {drawn ? <div className="mix-blend-darken">{media}</div> : <Unveil>{media}</Unveil>}
      </div>
    </article>
  );
}
