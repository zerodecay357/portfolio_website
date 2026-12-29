import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";

/**
 * Closing link. A sliver of the next project's lead media shows behind the
 * fold; hovering or focusing the link opens it. Touch screens get it open.
 */
export default function NextProject({ project }: { project: Project }) {
  const still = project.lead && (project.lead.kind === "video" ? project.lead.poster : project.lead.src);
  return (
    <aside aria-label="Next project" className="border-t border-rule">
      <Link
        href={`/projects/${project.slug}`}
        className="group wrap grid gap-y-10 py-20 focus-visible:-outline-offset-4 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:py-32"
      >
        <span className={still ? "lg:col-span-7" : "lg:col-span-12"}>
          <span className="block text-[17px] text-soft">Next</span>
          <span className="display t-section mt-4 block transition-colors duration-300 [overflow-wrap:break-word] group-hover:text-green">
            {project.title}
          </span>
        </span>
        {still && (
          <span className="relative block aspect-[16/10] overflow-hidden transition-[clip-path] duration-700 ease-out lg:col-span-5 [@media(hover:hover)]:[clip-path:inset(47%_0_47%_0)] [@media(hover:hover)]:group-hover:[clip-path:inset(0)] [@media(hover:hover)]:group-focus-visible:[clip-path:inset(0)]">
            <Image src={still} alt="" fill sizes="(min-width: 1024px) 40vw, 94vw" className="object-cover" />
          </span>
        )}
      </Link>
    </aside>
  );
}
