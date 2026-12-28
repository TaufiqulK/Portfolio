import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { films, lensIntro, series, shots, writing } from "@/data/lens";
import { site } from "@/data/site";
import { LensFrame } from "@/components/lens-frame";
import { FilmPlayer } from "@/components/film-player";

export const metadata: Metadata = pageMeta(
  "Lens",
  "Photography, short films, and music videos by Taufiqul Abrar Khan.",
  "/lens",
);

export default function LensPage() {
  let frame = 0;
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

      {/* Each series is a contact sheet: prints in columns, with edge numbers that run on. */}
      {series.map((s, si) => (
        <section key={s.id} aria-labelledby={`series-${s.id}`} className={si ? "mt-24" : ""}>
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
            <h2 id={`series-${s.id}`} className="display text-3xl sm:text-4xl">
              {s.title}
            </h2>
            <p className="font-serif italic text-muted">{s.note}</p>
          </div>
          <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {shots
              .filter((shot) => shot.series === s.id)
              .map((shot) => {
                const i = frame++;
                return (
                  <LensFrame
                    key={shot.src}
                    shot={shot}
                    index={i}
                    eager={i < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="mb-10 break-inside-avoid"
                  />
                );
              })}
          </div>
        </section>
      ))}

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

      {/* Writing and sound */}
      <section aria-labelledby="writing-title" className="mt-24">
        <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <h2 id="writing-title" className="display text-3xl sm:text-4xl">
            On the page
          </h2>
          <ul>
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
      </section>
    </section>
  );
}
