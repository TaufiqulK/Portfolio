import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCover } from "@/components/project-cover";
import { DisciplineTag } from "@/components/discipline-tag";
import { GithubIcon } from "@/components/icons";
import { btn } from "@/lib/ui";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMeta(project.title, project.summary, `/projects/${slug}`, "article");
}

export default async function CaseStudy({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const { caseStudy: cs } = project;

  const facts = [
    { k: "Role", v: project.role },
    { k: "Timeline", v: project.period },
    { k: "Status", v: project.status },
    { k: "Stack", v: project.tech.join(", ") },
  ];

  return (
    <article className="container-page">
      <Link href="/projects" transitionTypes={["nav-back"]} className={`${btn.quiet} enter`}>
        <ArrowLeft className="size-3.5" /> All work
      </Link>

      <header className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-end">
        <div>
          <div className="enter flex flex-wrap gap-4" style={{ "--i": 1 } as React.CSSProperties}>
            {project.disciplines.map((d) => (
              <DisciplineTag key={d} id={d} />
            ))}
          </div>
          <h1 className="display enter mt-5 text-[clamp(3rem,8vw,6.5rem)]" style={{ "--i": 2 } as React.CSSProperties}>
            {project.title}
          </h1>
          <p className="enter mt-5 max-w-2xl text-xl leading-relaxed text-muted" style={{ "--i": 3 } as React.CSSProperties}>
            {project.tagline}
          </p>
        </div>
        {(project.links.source || project.links.live) && (
          <div className="enter flex flex-wrap gap-3 lg:justify-end" style={{ "--i": 4 } as React.CSSProperties}>
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noreferrer" className={btn.primary}>
                {project.links.liveLabel ?? "Visit"} <ArrowUpRight className="size-4" />
              </a>
            )}
            {project.links.source && (
              <a href={project.links.source} target="_blank" rel="noreferrer" className={btn.ghost}>
                <GithubIcon className="size-4" /> Source
              </a>
            )}
            {project.links.liveNote && (
              <p className="flex basis-full gap-2 text-xs leading-relaxed text-faint lg:justify-end lg:text-right">
                <span className="live-dot mt-1.5 inline-block size-1.5 shrink-0 rounded-full bg-accent lg:order-2" />
                {project.links.liveNote}
              </p>
            )}
          </div>
        )}
      </header>

      <ViewTransition name={`cover-${project.slug}`} share="morph">
        <ProjectCover project={project} index={index} priority sizes="(max-width: 1200px) 100vw, 1100px" fit="meet" className="mt-12 aspect-[16/9] sm:aspect-[21/9]" />
      </ViewTransition>

      <dl className="mt-10 grid grid-cols-2 gap-6 border-b border-line pb-10 md:grid-cols-4">
        {facts.map((f) => (
          <div key={f.k}>
            <dt className="eyebrow">{f.k}</dt>
            <dd className="mt-2 text-sm leading-relaxed">{f.v}</dd>
          </div>
        ))}
      </dl>

      {project.metrics.length > 0 && (
        <dl className="mt-10 flex flex-wrap gap-x-16 gap-y-6">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <div className="flex flex-col-reverse">
                <dt className="mt-2 text-sm text-muted">{m.label}</dt>
                <dd className="display text-6xl text-accent">{m.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}

      <div className="prose-case mx-auto mt-16 grid max-w-3xl gap-14">
        <CaseBlock n="01" title="The problem">
          <p className="text-lg">{cs.problem}</p>
        </CaseBlock>
        <CaseBlock n="02" title="The approach">
          <ul>
            {cs.approach.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </CaseBlock>
        <CaseBlock n="03" title="The outcome">
          <p>{cs.outcome}</p>
          {project.screenshot && (
            <figure className="mt-8 lg:-mx-16">
              <Image
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                width={project.screenshot.width}
                height={project.screenshot.height}
                sizes="(max-width: 900px) 100vw, 900px"
                className="w-full rounded-[4px] border border-line"
              />
              <figcaption className="mt-3 font-serif text-base italic text-muted">{project.screenshot.caption}</figcaption>
            </figure>
          )}
        </CaseBlock>
        <CaseBlock n="04" title="What I learned">
          <ul>
            {cs.learnings.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </CaseBlock>
        {cs.next && cs.next.length > 0 && (
          <CaseBlock n="05" title="What’s next">
            <ul>
              {cs.next.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </CaseBlock>
        )}
      </div>

      <nav aria-label="More projects" className="mt-24 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
        <Link href={`/projects/${prev.slug}`} transitionTypes={["nav-back"]} className="group">
          <p className="eyebrow flex items-center gap-2">
            <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" /> Previous
          </p>
          <p className="display mt-3 text-3xl"><span className="ruled">{prev.title}</span></p>
        </Link>
        <Link href={`/projects/${next.slug}`} transitionTypes={["nav-forward"]} className="group text-right">
          <p className="eyebrow flex items-center justify-end gap-2">
            Next <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </p>
          <p className="display mt-3 text-3xl"><span className="ruled">{next.title}</span></p>
        </Link>
      </nav>
    </article>
  );
}

function CaseBlock({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 md:grid-cols-[9rem_1fr] md:gap-8">
      <h2 className="eyebrow pt-1.5">
        <span className="text-accent">{n}</span> <span className="text-ink">{title}</span>
      </h2>
      <div>{children}</div>
    </section>
  );
}
