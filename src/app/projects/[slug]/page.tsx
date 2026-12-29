import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import LineReveal from "@/components/motion/LineReveal";
import ChapterIndex from "@/components/project/ChapterIndex";
import Figure from "@/components/project/Figure";
import NextProject from "@/components/project/NextProject";
import Stats from "@/components/project/Stats";
import { titleLines, titleSize } from "@/components/project/titleLines";
import ProjectSceneLoader from "@/components/three/ProjectSceneLoader";
import Button from "@/components/ui/Button";
import { getProject, projects } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: `${project.title} | Shivanshu Aryan`, description: project.oneLiner };
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const lines = titleLines(project.title);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [project.field, project.year, project.credit].filter(Boolean);
  const chapters = project.chapters.map((c) => ({ ...c, id: slugify(c.heading) }));
  const contents = chapters.map(({ id, heading }) => ({ id, heading }));
  const scene = project.threeD && <ProjectSceneLoader kind={project.threeD} slug={slug} />;
  // Without lead media the model opens the page; otherwise it follows chapter two
  const sceneAfter = project.lead ? Math.min(1, chapters.length - 1) : -1;

  return (
    <article>
      <header className="wrap pb-14 pt-14 lg:pb-20 lg:pt-20">
        <div style={{ fontSize: titleSize(lines) }}>
          <LineReveal as="h1" lines={lines} className="display" />
        </div>
        <div className="mt-10 grid gap-y-8 lg:mt-16 lg:grid-cols-12 lg:gap-x-12">
          <ul aria-label="Project facts" className="flex flex-wrap gap-x-8 gap-y-1 text-[16px] text-soft lg:col-span-4 lg:block lg:space-y-1">
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="lede max-w-[46ch] lg:col-span-8">{project.oneLiner}</p>
        </div>
      </header>

      {project.lead && <Figure media={project.lead} width={project.lead.width / project.lead.height < 1.3 ? "inset" : "bleed"} />}
      {!project.lead && scene}

      {project.stats && project.stats.length > 0 && <Stats stats={project.stats} />}

      <div className={`relative pb-24 lg:pb-40 ${project.stats?.length ? "" : project.lead || scene ? "pt-24 lg:pt-40" : "pt-6"}`}>
        {chapters.length > 2 && (
          <div className="pointer-events-none absolute inset-0 hidden pb-24 lg:block lg:pt-[inherit]">
            <div className="wrap sticky top-28">
              <ChapterIndex chapters={contents} />
            </div>
          </div>
        )}

        <div className="space-y-24 lg:space-y-36">
          {chapters.map((c, i) => (
            <Fragment key={c.id}>
              <section id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28 space-y-14 lg:space-y-20">
                <div className="wrap grid lg:grid-cols-12 lg:gap-x-12">
                  <div className="lg:col-span-8 lg:col-start-5">
                    <h2 id={`${c.id}-title`} className="title t-item max-w-[22ch]">
                      {c.heading}
                    </h2>
                    <div className="mt-7 max-w-[66ch] space-y-5 text-[18px] leading-[1.65]">
                      {c.paragraphs.map((p, n) => (
                        <p key={n} className={`[overflow-wrap:anywhere] ${i === 0 && n === 0 ? "lede" : ""}`}>
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
                {c.figures
                  ?.filter((f) => f.src !== project.lead?.src)
                  .map((f) => <Figure key={f.src} media={f} />)}
              </section>
              {i === sceneAfter && scene && <div className="relative z-10 bg-page">{scene}</div>}
            </Fragment>
          ))}

          {project.links.length > 0 && (
            <div className="wrap grid lg:grid-cols-12 lg:gap-x-12">
              <ul aria-label="Links" className="flex flex-wrap items-center gap-x-8 gap-y-3 lg:col-span-8 lg:col-start-5">
                {project.links.map((l, i) => (
                  <li key={l.href}>
                    <Button href={l.href} variant={i === 0 ? "solid" : "plain"}>
                      {l.label}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <NextProject project={next} />
    </article>
  );
}
