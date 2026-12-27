import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";
import { DISCIPLINES, DISCIPLINE_ORDER } from "@/lib/disciplines";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMeta("Work", "Projects across AI, security, and software engineering, with the reasoning behind each one.", "/projects");

export default function ProjectsPage() {
  const used = DISCIPLINE_ORDER.filter((d) => projects.some((p) => p.disciplines.includes(d)));

  return (
    <section className="container-page filterable">
      <header className="max-w-3xl pb-12 pt-6">
        <p className="eyebrow enter">{projects.length} projects</p>
        <h1 className="display enter mt-5 text-[clamp(2.8rem,7vw,5.5rem)]" style={{ "--i": 1 } as React.CSSProperties}>
          Built to be used, written up to be understood.
        </h1>
        <p className="enter mt-6 text-lg leading-relaxed text-muted" style={{ "--i": 2 } as React.CSSProperties}>
          Every project here starts with a real problem. Each case study covers the problem, how I approached it, what
          happened, and what I’d do next.
        </p>
      </header>

      <fieldset className="enter mb-14 flex flex-wrap items-baseline gap-x-7 gap-y-3 border-y border-line px-1 py-5" style={{ "--i": 3 } as React.CSSProperties}>
        <legend className="sr-only">Filter by discipline</legend>
        {[
          { id: "all", label: "Everything", count: projects.length },
          ...used.map((d) => ({ id: d, label: DISCIPLINES[d].short, count: projects.filter((p) => p.disciplines.includes(d)).length })),
        ].map((f) => (
          <label
            key={f.id}
            className="filter-chip af press inline-flex cursor-pointer items-center gap-2 px-1.5 py-1 font-serif text-xl text-faint hover:text-ink"
          >
            <input type="radio" name="discipline" id={`filter-${f.id}`} defaultChecked={f.id === "all"} className="sr-only" />
            {f.id !== "all" && (
              <span aria-hidden className={cn("inline-block size-1.5 rounded-full", DISCIPLINES[f.id as keyof typeof DISCIPLINES].bg)} />
            )}
            {f.label}
            <sup className="-ml-1 font-sans text-[0.6rem] not-italic tabular-nums text-faint">{f.count}</sup>
          </label>
        ))}
      </fieldset>

      <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} headingLevel="h2" />
        ))}
      </div>
    </section>
  );
}
