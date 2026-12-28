import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { about, principles, now } from "@/data/profile";
import { experience, certifications } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { site } from "@/data/site";
import { btn } from "@/lib/ui";

export const metadata: Metadata = pageMeta("About", "From Dhaka to Michigan State: how Taufiqul Abrar Khan thinks about software, security, photography, and the business of being understood.", "/about");

const GROUPS = [
  { type: "work", title: "Work" },
  { type: "education", title: "Education" },
  { type: "leadership", title: "Community" },
] as const;

export default function AboutPage() {
  return (
    <div className="container-page">
      {/* Story */}
      <section className="grid gap-12 pt-6 lg:grid-cols-[20rem_1fr] lg:gap-20">
        <aside className="enter max-w-sm lg:sticky lg:top-28 lg:max-w-none lg:self-start">
          {/* TODO: replace with a portrait at /public/about/portrait.jpg */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sunken">
            <Image
              src="/home/homephoto1.jpg"
              alt={`Portrait of ${site.name}`}
              fill
              sizes="(max-width: 1024px) 24rem, 20rem"
              preload
              className="object-cover"
            />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            {site.name}
            <br />
            {site.location}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={site.resume} target="_blank" rel="noreferrer" className={btn.primary}>
              <Download className="size-4" /> Résumé
            </a>
          </div>
        </aside>

        <div>
          <h1 className="display enter text-[clamp(2.8rem,7vw,5.5rem)]" style={{ "--i": 1 } as React.CSSProperties}>
            I build things, then I learn how to explain them.
          </h1>
          <div
            className="enter mt-10 max-w-[38rem] space-y-6 font-serif text-[1.3rem] leading-[1.7] text-ink/85"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {about.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <figure className="mt-16 border-l-2 border-accent pl-6 sm:pl-8">
            <blockquote className="display max-w-[36rem] text-3xl leading-tight sm:text-4xl">
              Products win when they’re understood.
            </blockquote>
            <figcaption className="mt-5 max-w-[38rem] leading-relaxed text-muted">{about.businessAngle}</figcaption>
          </figure>
        </div>
      </section>

      {/* Lately */}
      <section className="mt-32">
        <div className="grid gap-10 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 className="display text-4xl sm:text-5xl">Lately</h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {now.map((n) => (
              <div key={n.label}>
                <dt className="font-serif text-lg italic text-accent">{n.label}</dt>
                <dd className="mt-1.5 leading-relaxed text-muted">{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Principles */}
      <section className="mt-32">
        <h2 className="display border-t border-line pt-8 text-4xl sm:text-5xl">How I work</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="grid gap-2 border-t border-line pt-5">
              <dt className="display text-2xl">{p.title}</dt>
              <dd className="leading-relaxed text-muted">{p.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Experience */}
      <section className="mt-32">
        <h2 className="display border-t border-line pt-8 text-4xl sm:text-5xl">Experience</h2>
        {GROUPS.map((g) => {
          const roles = experience.filter((r) => r.type === g.type);
          if (!roles.length) return null;
          return (
            <div key={g.type} className="mt-12 grid gap-6 lg:grid-cols-[12rem_1fr]">
              <h3 className="text-sm font-medium text-accent">{g.title}</h3>
              <ol className="space-y-12">
                {roles.map((r) => (
                  <li key={r.org} className="grid gap-2">
                    <p className="eyebrow">{r.period}</p>
                    <h4 className="display text-2xl sm:text-3xl">{r.role}</h4>
                    <p className="text-muted">
                      {r.orgUrl ? (
                        <a href={r.orgUrl} target="_blank" rel="noreferrer" className="link-underline text-ink">
                          {r.org}
                        </a>
                      ) : (
                        <span className="text-ink">{r.org}</span>
                      )}
                      , {r.location}
                    </p>
                    <ul className="prose-case mt-3 max-w-[42rem]">
                      {r.bullets.map((b) => (
                        <li key={b.slice(0, 32)}>{b}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </section>

      {/* Toolkit + certifications */}
      <section className="mt-32 grid gap-16 lg:grid-cols-[1fr_20rem]">
        <div>
          <h2 className="display border-t border-line pt-8 text-4xl sm:text-5xl">Toolkit</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((g) => (
              <div key={g.title}>
                <h3 className="text-sm font-medium text-accent">{g.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{g.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="display border-t border-line pt-8 text-4xl">Certifications</h2>
          <ul className="mt-10 space-y-6">
            {certifications.map((c) => (
              <li key={c.name} className="border-t border-line pt-4">
                <p className="font-medium">{c.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {c.issuer}, {c.status === "earned" ? `earned ${c.year}` : "in progress"}
                </p>
              </li>
            ))}
          </ul>
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className={`${btn.quiet} mt-8`}>
            Verify on LinkedIn <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
