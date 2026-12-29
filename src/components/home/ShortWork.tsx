import Link from "next/link";
import LineReveal from "@/components/motion/LineReveal";
import { builds, shortWork } from "@/lib/projects";

export default function ShortWork() {
  return (
    <section aria-labelledby="short-title" className="wrap scene">
      <LineReveal id="short-title" lines={["Shorter write-ups"]} className="display t-section" />
      <ul className="group/list mt-12 lg:mt-20">
        {shortWork.map((p) => (
          <li key={p.slug} className="border-t border-rule">
            <Link
              href={`/projects/${p.slug}`}
              className="group grid gap-x-12 gap-y-2 py-7 transition-opacity duration-300 group-has-[a:hover]/list:not-hover:opacity-45 lg:grid-cols-12 lg:items-baseline"
            >
              <h3 className="title t-item transition-transform duration-500 ease-out group-hover:translate-x-3 lg:col-span-6">
                {p.title}
              </h3>
              <p className="max-w-[56ch] text-soft lg:col-span-6">{p.oneLiner}</p>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="title mt-28 text-[clamp(1.75rem,3vw,2.6rem)]">Also built</h2>
      <ul className="mt-8 gap-x-12 sm:columns-2 lg:columns-3">
        {builds.map((b) => (
          <li key={b.title} className="mb-8 break-inside-avoid">
            <h3 className="flex min-h-11 items-center font-semibold">
              {b.href ? (
                <a href={b.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">
                  <span className="link">{b.title}</span>
                </a>
              ) : (
                b.title
              )}
            </h3>
            <p className="max-w-[44ch] text-[16px] text-soft">{b.oneLiner}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
