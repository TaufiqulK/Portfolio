import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/types";
import { ProjectCover } from "@/components/project-cover";
import { DisciplineTag } from "@/components/discipline-tag";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  size = "md",
  headingLevel: Heading = "h3",
  className,
}: {
  project: Project;
  index: number;
  size?: "md" | "lg";
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const lg = size === "lg";
  return (
    <Link
      href={`/projects/${project.slug}`}
      transitionTypes={["nav-forward"]}
      data-disciplines={project.disciplines.join(" ")}
      className={cn(
        "group grid content-start gap-5 rounded-md outline-offset-8",
        lg && "md:grid-cols-[1.35fr_1fr] md:items-center md:gap-10",
        className,
      )}
    >
      <ViewTransition name={`cover-${project.slug}`} share="morph">
        <ProjectCover
          project={project}
          index={index}
          className={cn(
            "aspect-[16/10]",
          )}
        />
      </ViewTransition>
      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.disciplines.map((d) => (
            <DisciplineTag key={d} id={d} />
          ))}
          <span className="font-serif text-sm italic text-faint">{project.status.toLowerCase()}</span>
        </div>
        <Heading className={cn("display mt-3 flex items-start gap-2", lg ? "text-4xl sm:text-5xl" : "text-3xl")}>
          {project.title}
          <ArrowUpRight className="mt-1 size-5 shrink-0 text-faint transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </Heading>
        <p className={cn("mt-3 leading-relaxed text-muted", lg && "text-lg")}>{project.summary}</p>
        {lg && project.metrics.length > 0 && (
          <dl className="mt-6 flex gap-8 border-t border-line pt-5">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-muted">{m.label}</dt>
                <dd className="display text-3xl text-accent">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-5 text-xs text-faint">{project.tech.slice(0, 4).join(", ")}</p>
      </div>
    </Link>
  );
}
