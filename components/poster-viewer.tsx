"use client";

import Image from "next/image";
import { useRef } from "react";
import { X } from "lucide-react";

type Poster = { src: string; title: string; note: string; alt: string; width: number; height: number };

/** A poster thumbnail that opens full size, uncompressed, in a native dialog. */
export function PosterViewer({ poster }: { poster: Poster }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        aria-label={`Enlarge the poster: ${poster.title}`}
        className="af af-lg group/poster relative mt-6 block aspect-[2/3] w-full max-w-[20rem] cursor-zoom-in"
      >
        <span className="absolute inset-0 overflow-hidden rounded-[3px] bg-sunken">
          <Image
            src={poster.src}
            alt={poster.alt}
            fill
            sizes="(max-width: 768px) 80vw, 20rem"
            className="object-cover transition-[scale] duration-700 ease-out-soft group-hover/poster:scale-[1.03]"
          />
        </span>
        <span className="absolute bottom-3 right-3 rounded-[2px] bg-paper/90 px-2.5 py-1 text-xs text-ink opacity-0 transition-opacity group-hover/poster:opacity-100 group-focus-visible/poster:opacity-100">
          Click to enlarge
        </span>
      </button>

      <dialog
        ref={ref}
        aria-label={poster.title}
        onClick={(e) => !(e.target as Element).closest("img, button, a, p") && close()}
        className="poster-dialog m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-black/90 backdrop:backdrop-blur-md"
      >
        <div className="flex max-h-[100dvh] flex-col items-center gap-4 p-4 sm:flex-row sm:items-end sm:gap-8 sm:p-8">
          <Image
            src={poster.src}
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            unoptimized
            className="h-auto max-h-[calc(100dvh-9rem)] w-auto rounded-[3px] sm:max-h-[calc(100dvh-4rem)]"
          />
          <div className="max-w-xs pb-2">
            <p className="font-serif text-2xl italic">{poster.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{poster.note}</p>
            <button
              type="button"
              onClick={close}
              className="af press mt-5 inline-flex items-center gap-2 rounded-[2px] border border-white/60 px-4 py-2 text-sm text-white hover:bg-white hover:text-black"
            >
              <X className="size-4" /> Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
