import Link from "next/link";
import { Download } from "lucide-react";
import { hero, pillars, stats, credentials, closing } from "@/data/profile";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { shots } from "@/data/lens";
import { homePhotos } from "@/data/home-photos";
import { site } from "@/data/site";
import { PhotoBubbles } from "@/components/photo-bubbles";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { LocalTime } from "@/components/local-time";
import { CopyButton } from "@/components/copy-button";
import { FilmReel } from "@/components/film-reel";
import { DISCIPLINES } from "@/lib/disciplines";
import { DebugRun } from "@/components/debug-run";
import { btn } from "@/lib/ui";
import { cn } from "@/lib/utils";

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const work = experience.filter((r) => r.type === "work");
  const school = experience.find((r) => r.type === "education");

  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="container-page">
        <div className="grid items-center gap-10 pb-12 pt-4 lg:grid-cols-[1.2fr_1fr] lg:gap-6 lg:pb-20 lg:pt-10">
          <div>
            <p className="enter flex items-center gap-2.5 text-sm text-muted" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="live-dot inline-block size-2 rounded-full bg-accent" />
              {site.availability.label}
            </p>
            <p className="enter mt-8 text-2xl text-muted sm:text-[1.75rem]" style={{ "--i": 1 } as React.CSSProperties}>
              Hi, I’m {site.firstName}.
            </p>
            <h1
              className="enter display mt-3 text-[clamp(2.6rem,6.4vw,5.2rem)]"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              {hero.headline[0]}
              <span className="block italic text-accent">{hero.headline[1]}</span>
            </h1>
            <p
              className="enter mt-7 max-w-xl text-lg leading-relaxed text-muted"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              {hero.lede}
            </p>
            <div className="enter mt-9 flex flex-wrap gap-3" style={{ "--i": 4 } as React.CSSProperties}>
              <Link href="/projects" className={btn.primary}>
                See the work
              </Link>
              <a href={site.resume} target="_blank" rel="noreferrer" className={btn.ghost}>
                <Download className="size-4" /> Résumé
              </a>
            </div>
          </div>

          <div className="enter mx-auto w-full max-w-[26rem] sm:max-w-[32rem] lg:max-w-[36rem]" style={{ "--i": 3 } as React.CSSProperties}>
            <PhotoBubbles photos={homePhotos} />
          </div>
        </div>

        {/* Spec bar */}
        <dl className="enter grid grid-cols-2 border-y border-line lg:grid-cols-4" style={{ "--i": 5 } as React.CSSProperties}>
          {[
            { k: "Studying", v: "B.S. Computer Science, Michigan State" },
            { k: "Focus", v: "AI, security, and software" },
            { k: "Graduating", v: "December 2027" },
            { k: "Local time", v: <><LocalTime /> in {site.location}</> },
          ].map((item, i) => (
            <div
              key={item.k}
              className={cn(
                "py-5 pr-4",
                i % 2 === 1 && "border-l border-line pl-4 lg:pl-6",
                i === 2 && "border-t border-line lg:border-l lg:border-t-0 lg:pl-6",
                i === 3 && "border-t border-line lg:border-t-0",
              )}
            >
              <dt className="eyebrow">{item.k}</dt>
              <dd className="mt-1.5 text-sm">{item.v}</dd>
            </div>
          ))}
        </dl>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 py-6 text-sm text-faint">
          {credentials.map((c) => (
            <li key={c} className="flex items-center gap-6">
              {c}
            </li>
          ))}
        </ul>
      </section>

      {/* -------------------------------------------- Disciplines index */}
      <section className="container-page mt-24 sm:mt-28">
        <h2 className="display max-w-3xl text-4xl sm:text-5xl">Five disciplines, one way of working.</h2>
        <ul className="mt-10 grid grid-cols-2 border-t border-line sm:grid-cols-3 lg:grid-cols-5">
          {pillars.map((p) => {
            const d = DISCIPLINES[p.id];
            return (
              <li key={p.id} className="border-b border-line py-6 pr-4 lg:border-b-0">
                <span aria-hidden className={cn("mb-4 block size-2 rounded-full", d.bg)} />
                <h3 className="display text-2xl leading-tight">{p.title}</h3>
                <p className={cn("mt-1.5 font-serif italic", d.text)}>{p.kicker}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ------------------------------------------------ Selected work */}
      <section className="container-page mt-28 sm:mt-36">
        <SectionHeading
          title="Things I’ve built, and why I built them."
          action={{ href: "/projects", label: "All projects" }}
        />
        <div className="grid gap-16 md:gap-20">
          {featured[0] && <ProjectCard project={featured[0]} index={0} size="lg" />}
          <div className="grid gap-16 md:grid-cols-2 md:gap-10">
            {featured.slice(1).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------ Numbers, as a sentence */}
      <section className="container-page mt-28 sm:mt-36">
        <p className="display max-w-5xl border-t border-line pt-10 text-[clamp(1.75rem,3.6vw,2.9rem)] leading-[1.22] text-muted">
          {stats.map((s, i) => (
            <span key={s.label}>
              <span className="text-ink">{s.value}</span> {s.label}
              {i < stats.length - 1 ? ". " : "."}
            </span>
          ))}
        </p>
      </section>

      {/* --------------------------------------------------- Experience */}
      <section className="container-page mt-28 sm:mt-36">
        <SectionHeading title="Where I’ve put it to work." action={{ href: "/about", label: "Full story" }} />
        <ol className="border-t border-line">
          {[...work, ...(school ? [school] : [])].map((r) => (
            <li key={r.org} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline sm:gap-8">
              <p className="eyebrow">{r.period}</p>
              <h3 className="display text-2xl">{r.role}</h3>
              <p className="text-sm text-muted">{r.org}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ----------------------------------------------- Darkroom strip */}
      <section className="dark mt-28 bg-sunken py-20 text-ink sm:mt-36 sm:py-28">
        <div className="container-page">
          <SectionHeading
            title="Seeing is a skill."
            action={{ href: "/lens", label: "Open the contact sheet" }}
          />
        </div>
        <FilmReel shots={shots} />
      </section>

      {/* --------------------------------------------------------- Play */}
      <section id="play" className="container-page mt-28 scroll-mt-28 sm:mt-36">
        <div className="grid gap-10 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <h2 className="display text-4xl sm:text-5xl">Take a break.</h2>
            <p className="mt-4 max-w-xs leading-relaxed text-muted">Every project has bugs. Here, you get to jump them.</p>
          </div>
          <DebugRun />
        </div>
      </section>

      {/* ------------------------------------------------------ Closing */}
      <section className="container-page mt-32 sm:mt-40">
        <h2 className="display max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)]">{closing.headline}</h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${site.email}`}
            className="display link-underline break-all text-[clamp(1.6rem,4.5vw,2.75rem)] text-accent"
          >
            {site.email}
          </a>
          <CopyButton value={site.email} label="Copy email" />
        </div>
      </section>
    </>
  );
}
