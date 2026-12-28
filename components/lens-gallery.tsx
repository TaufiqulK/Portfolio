"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Shot } from "@/data/types";
import { LensFrame, frameLabel } from "@/components/lens-frame";

type Series = { id: string; title: string; note: string };

/** Clicks on these keep the viewer open; a click anywhere else closes it. */
const KEEP_OPEN = "img, button, a, p, [data-keep]";

/**
 * The photo series as contact sheets. Opening a print "develops" it in a
 * dialog at original quality: the image comes up like paper in the tray,
 * a grease pencil circles the frame number and scribbles a verdict, and
 * the notes surface line by line. Arrow keys or the side buttons move
 * through every print; Escape or a click outside closes it.
 */
export function LensGallery({ series, shots }: { series: Series[]; shots: Shot[] }) {
  // Order shots by series so frame numbers and prev/next follow the page.
  const ordered = series.flatMap((s) => shots.filter((shot) => shot.series === s.id));
  const total = ordered.length;
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (i: number) => {
    setOpen(i);
    if (!ref.current?.open) ref.current?.showModal();
  };
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + total) % total));

  const isOpen = open !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) setOpen((i) => (i === null ? i : (i + d + total) % total));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, total]);

  const current = open === null ? null : ordered[open];
  const currentSeries = current ? series.find((s) => s.id === current.series) : undefined;

  return (
    <>
      {series.map((s, si) => (
        <section key={s.id} aria-labelledby={`series-${s.id}`} className={si ? "mt-24" : ""}>
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
            <h2 id={`series-${s.id}`} className="display text-3xl sm:text-4xl">
              {s.title}
            </h2>
            <p className="font-serif italic text-muted">{s.note}</p>
          </div>
          <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {ordered.map((shot, i) =>
              shot.series !== s.id ? null : (
                <div key={shot.src} className="af group/print mb-10 break-inside-avoid">
                  <LensFrame
                    shot={shot}
                    index={i}
                    eager={i < 3}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <button
                    type="button"
                    onClick={() => show(i)}
                    aria-label={`Open and read the notes: ${shot.alt ?? "photograph"}`}
                    className="absolute inset-0 cursor-zoom-in focus-visible:outline-none"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-2.5 top-2.5 rounded-[2px] bg-paper/90 px-2 py-0.5 font-serif text-sm italic text-ink opacity-0 transition-opacity duration-300 group-hover/print:opacity-100"
                  >
                    develop
                  </span>
                </div>
              ),
            )}
          </div>
        </section>
      ))}

      <dialog
        ref={ref}
        aria-label={current?.note?.title ?? current?.alt ?? "Photograph"}
        onClose={() => setOpen(null)}
        onClick={(e) => !(e.target as Element).closest(KEEP_OPEN) && ref.current?.close()}
        className="poster-dialog m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-[oklch(0.12_0.01_215/0.97)] backdrop:backdrop-blur-md"
      >
        {current && (
          <div
            key={current.src}
            className="darkroom flex max-h-[100dvh] max-w-[100vw] flex-col items-center gap-5 overflow-y-auto p-4 sm:p-8 lg:flex-row lg:items-end lg:gap-10"
          >
            {/* Original quality, so a plain img rather than the optimizer. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={current.alt ?? ""}
              className="develop max-h-[calc(100dvh-16rem)] w-auto max-w-full rounded-[2px] object-contain shadow-[0_30px_80px_-30px_black] lg:max-h-[calc(100dvh-4rem)] lg:max-w-[min(64rem,calc(100vw-26rem))]"
            />

            <div className="w-full max-w-md shrink-0 pb-1 lg:w-72">
              {/* Frame number, circled in grease pencil, with a scribbled verdict. */}
              <div data-keep className="relative inline-flex items-baseline gap-5">
                <span className="relative px-3 py-2 font-mono text-sm tracking-wide text-[oklch(0.8_0.1_178)]">
                  {frameLabel(open!)}
                  <svg aria-hidden viewBox="0 0 120 48" preserveAspectRatio="none" className="grease absolute -inset-x-2 -inset-y-1 size-[calc(100%+1rem)] overflow-visible">
                    <path d="M14 30 C 8 12, 58 2, 100 10 C 124 15, 120 38, 84 43 C 52 48, 10 45, 9 28 C 8 18, 26 9, 48 8" />
                  </svg>
                </span>
                {current.note?.mark && (
                  <span className="scribble font-serif text-xl italic text-[oklch(0.68_0.2_28)]">
                    {current.note.mark}
                  </span>
                )}
              </div>

              {current.note && (
                <>
                  <p className="surface mt-5 font-serif text-3xl italic leading-tight" style={{ "--d": "0.55s" } as React.CSSProperties}>
                    {current.note.title}
                  </p>
                  <p className="surface mt-3 leading-relaxed text-white/75" style={{ "--d": "0.75s" } as React.CSSProperties}>
                    {current.note.body}
                  </p>
                </>
              )}
              <p className="surface mt-4 text-sm text-white/50" style={{ "--d": "0.95s" } as React.CSSProperties}>
                From <span className="italic">{currentSeries?.title}</span>
              </p>

              <div className="mt-6 flex items-center gap-1 border-t border-white/15 pt-4 text-sm">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="af press grid size-10 place-items-center text-white/80 hover:text-white"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <span className="tabular-nums text-white/60">
                  {open! + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="af press grid size-10 place-items-center text-white/80 hover:text-white"
                >
                  <ChevronRight className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => ref.current?.close()}
                  aria-label="Close"
                  className="af press ml-auto inline-flex h-10 items-center gap-2 px-3 text-white/80 hover:text-white"
                >
                  <X className="size-4" /> Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
