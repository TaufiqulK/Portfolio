import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { LocalTime } from "@/components/local-time";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-3xl sm:text-4xl">
            {site.name.split(" ").slice(0, 2).join(" ")}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Engineer in training, storyteller by habit. Building at the edge of AI, security, and
            the market.
          </p>
          <p className="eyebrow mt-6 flex items-center gap-2">
            <span className="live-dot inline-block size-1.5 rounded-full bg-accent" />
            {site.location}, <LocalTime />
          </p>
        </div>

        <div>
          <p className="eyebrow mb-4">Index</p>
          <ul className="grid gap-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-underline text-muted hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="grid gap-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="link-underline text-muted hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-ink">
                <GithubIcon className="size-3.5" /> GitHub <ArrowUpRight className="size-3" />
              </a>
            </li>
            <li>
              <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-ink">
                <LinkedinIcon className="size-3.5" /> LinkedIn <ArrowUpRight className="size-3" />
              </a>
            </li>
            <li>
              <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-ink">
                Instagram <ArrowUpRight className="size-3" />
              </a>
            </li>
            <li>
              <a href={site.socials.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-ink">
                YouTube <ArrowUpRight className="size-3" />
              </a>
            </li>
            <li>
              <a href={site.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-ink">
                Résumé (PDF) <ArrowUpRight className="size-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-line py-6 text-xs text-faint sm:flex-row sm:justify-between">
        <span>© {year} {site.name}. Designed and built by hand.</span>
        <span>Built with Next.js. No trackers. Press / to search the site.</span>
      </div>
    </footer>
  );
}
