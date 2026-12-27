import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/data/site";
import { CopyButton } from "@/components/copy-button";
import { LocalTime } from "@/components/local-time";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { btn } from "@/lib/ui";

export const metadata: Metadata = pageMeta("Contact", "Get in touch with Taufiqul Abrar Khan about internships, projects, or a conversation.", "/contact");

const intents = [
  {
    title: "An internship or role",
    body: "AI, software engineering, or security. Tell me about the team and what you’re building.",
    subject: "Internship opportunity",
  },
  {
    title: "A project together",
    body: "Hackathons, side projects, research, or anything that needs an engineer who also cares about the story.",
    subject: "Project collaboration",
  },
  {
    title: "A conversation",
    body: "Product, marketing, photography, grad school, or the path from Dhaka to East Lansing.",
    subject: "Hello",
  },
];

export default function ContactPage() {
  return (
    <section className="container-page">
      <header className="pt-6">
        <p className="enter flex items-center gap-2.5 text-sm text-muted">
          <span className="live-dot inline-block size-2 rounded-full bg-accent" />
          {site.availability.label}
        </p>
        <h1 className="display enter mt-6 max-w-4xl text-[clamp(2.8rem,7vw,5.5rem)]" style={{ "--i": 1 } as React.CSSProperties}>
          Write to me. I read everything.
        </h1>
        <div className="enter mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" style={{ "--i": 2 } as React.CSSProperties}>
          <a
            href={`mailto:${site.email}`}
            className="display link-underline w-fit text-[clamp(1.8rem,5vw,3.2rem)] text-accent"
          >
            {site.email}
          </a>
          <CopyButton value={site.email} label="Copy address" className="w-fit" />
        </div>
      </header>

      <ul className="mt-20 border-t border-line">
        {intents.map((it) => (
          <li key={it.subject} className="border-b border-line">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(it.subject)}`}
              className="group grid gap-3 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] md:items-baseline md:gap-10"
            >
              <h2 className="display text-3xl transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5 sm:text-4xl">
                {it.title}
              </h2>
              <p className="max-w-md leading-relaxed text-muted">{it.body}</p>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink group-hover:text-accent">
                Start an email <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <dl className="mt-16 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
        <div>
          <dt className="eyebrow">Based in</dt>
          <dd className="mt-2">
            {site.location}. It’s <LocalTime /> here.
          </dd>
        </div>
        <div>
          <dt className="eyebrow">Elsewhere</dt>
          <dd className="mt-2 flex flex-wrap gap-4">
            <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
              <LinkedinIcon className="size-4" /> LinkedIn
            </a>
            <a href={site.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
              <GithubIcon className="size-4" /> GitHub
            </a>
          </dd>
        </div>
        <div>
          <dt className="eyebrow">Résumé</dt>
          <dd className="mt-2">
            <a href={site.resume} target="_blank" rel="noreferrer" className={`${btn.quiet} text-base text-ink`}>
              <Download className="size-4" /> Download PDF
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
