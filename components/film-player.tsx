"use client";

import Image from "next/image";
import { useState } from "react";
import type { Film } from "@/data/types";

/**
 * A YouTube film that costs nothing until it's played: a thumbnail and a
 * play mark, swapped for the privacy-enhanced embed on click.
 */
export function FilmPlayer({ film }: { film: Film & { youtube: string } }) {
  const [playing, setPlaying] = useState(false);
  const [warned, setWarned] = useState(!film.advisory);

  if (playing) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-[3px] bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${film.youtube}?autoplay=1&rel=0`}
          title={film.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => (warned ? setPlaying(true) : setWarned(true))}
      aria-label={warned ? `Play ${film.title}` : `Content note for ${film.title}. Press again to show the film.`}
      className="af af-lg group/film relative block aspect-video w-full overflow-visible rounded-[3px] text-left"
    >
      <span className="absolute inset-0 overflow-hidden rounded-[3px] bg-sunken">
        <Image
          src={`https://i.ytimg.com/vi/${film.youtube}/hqdefault.jpg`}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover transition-[filter,scale] duration-700 ease-out-soft group-hover/film:scale-[1.02] ${warned ? "" : "blur-xl"}`}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
      </span>
      {warned ? (
        <span className="absolute bottom-4 left-4 flex items-center gap-3 text-white">
          <span className="grid size-11 place-items-center rounded-full border border-white/70 backdrop-blur-sm transition-colors group-hover/film:bg-white group-hover/film:text-black">
            <svg viewBox="0 0 12 12" className="ml-0.5 size-3.5" aria-hidden>
              <path d="M2 1.2v9.6L10.5 6z" fill="currentColor" />
            </svg>
          </span>
          <span className="font-serif text-lg italic">Play</span>
        </span>
      ) : (
        <span className="absolute inset-0 grid place-content-center bg-black/55 p-6 text-center text-white">
          <span className="font-serif text-xl italic">Content note</span>
          <span className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/85">{film.advisory}</span>
          <span className="mx-auto mt-5 inline-flex items-center gap-2 rounded-[2px] border border-white/80 px-5 py-2.5 text-[15px] font-medium text-white transition-colors group-hover/film:bg-white group-hover/film:text-black">
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8s-2.4 4.5-6.5 4.5S1.5 8 1.5 8z" />
              <circle cx="8" cy="8" r="2" />
            </svg>
            Show the film
          </span>
        </span>
      )}
    </button>
  );
}
