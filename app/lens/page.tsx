import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { films, lensIntro, poster, series, shots, writing } from "@/data/lens";
import { site } from "@/data/site";
import { LensGallery } from "@/components/lens-gallery";
import { FilmPlayer } from "@/components/film-player";
import { PosterViewer } from "@/components/poster-viewer";
import { SafelightBulb } from "@/components/safelight-bulb";

export const metadata: Metadata = pageMeta(
  "Lens",
  "Photography, short films, and music videos by Taufiqul Abrar Khan.",
  "/lens",
);

export default function LensPage() {
  return (
    <section className="container-page">
      <header className="grid gap-6 pb-16 pt-6 md:grid-cols-[1fr_22rem] md:items-end">
        <h1 className="display enter text-[clamp(2.8rem,7vw,5.5rem)]">{lensIntro.headline}</h1>
        <div className="enter" style={{ "--i": 1 } as React.CSSProperties}>
          <p className="leading-relaxed text-muted">{lensIntro.body}</p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <a href={site.socials.instagram} target="_blank" rel="noreferrer" className="ruled text-ink">
              Instagram
            </a>
            <a href={site.socials.youtube} target="_blank" rel="noreferrer" className="ruled text-ink">
              YouTube
            </a>
            <a href="#films" className="ruled text-ink">
              Films
            </a>
          </p>
        </div>
      </header>

      {/* Each series is a contact sheet; any print opens full size. */}
      <LensGallery series={series} shots={shots} />

      {/* Films */}
      <section id="films" aria-labelledby="films-title" className="mt-24 scroll-mt-28">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
          <h2 id="films-title" className="display text-3xl sm:text-4xl">
            Moving pictures
          </h2>
          <p className="font-serif italic text-muted">Short films and music videos from my film coursework.</p>
        </div>
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
          {films.map((f) => (
            <article key={f.title}>
              {f.youtube ? (
                <FilmPlayer film={{ ...f, youtube: f.youtube }} />
              ) : (
                <a
                  href={f.href}
                  target="_blank"
                  rel="noreferrer"
                  className="af af-lg film-strip grid aspect-video place-content-center rounded-[3px] text-center text-white"
                >
                  <span className="font-serif text-xl italic">Watch on MSU MediaSpace</span>
                </a>
              )}
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="display text-2xl">{f.title}</h3>
                <p className="text-sm text-faint">
                  {f.kind}
                  {f.year ? `, ${f.year}` : ""}
                </p>
              </div>
              <p className="mt-1.5 leading-relaxed text-muted">{f.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Poster, writing and sound */}
      <section aria-labelledby="writing-title" className="mt-24">
        <div className="grid gap-12 border-t border-line pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <figure>
            <h2 className="display text-3xl sm:text-4xl">Poster</h2>
            <PosterViewer poster={poster} />
            <figcaption className="mt-4 max-w-[20rem]">
              <p className="font-serif text-lg italic">{poster.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{poster.note}</p>
            </figcaption>
          </figure>
          <div>
            <h2 id="writing-title" className="display text-3xl sm:text-4xl">
              On the page
            </h2>
            <ul className="mt-6">
              {writing.map((w) => (
                <li key={w.title} className="border-b border-line first:border-t">
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-6 py-4"
                  >
                    <span className="ruled font-serif text-xl">{w.title}</span>
                    <span className="text-sm text-faint">{w.kind}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Not everyone finds the Konami code. */}
      <div className="mt-20 flex justify-end pr-[7%]">
        <SafelightBulb />
      </div>
    </section>
  );
}
