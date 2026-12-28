import Image from "next/image";
import type { Shot } from "@/data/types";
import { cn } from "@/lib/utils";

/** Edge printing as it appears on a strip of 35mm negative: "14 ▸ 14A". */
export function frameLabel(index: number) {
  const n = 12 + index;
  return `${n} ▸ ${n}A`;
}

const ASPECT = { landscape: "aspect-[3/2]", portrait: "aspect-[4/5]", square: "aspect-square" } as const;

/** A single print: image, edge numbering, and an optional title/caption. */
export function LensFrame({
  shot,
  index,
  className,
  aspect,
  sizes = "(max-width: 768px) 50vw, 25vw",
  eager = false,
}: {
  shot: Shot;
  index: number;
  className?: string;
  aspect?: string;
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <figure className={className}>
      <div className={cn("relative overflow-hidden rounded-[3px] bg-sunken", aspect ?? ASPECT[shot.aspect])}>
        {shot.src && (
          <Image
            src={shot.src}
            alt={shot.alt || shot.title || "Photograph"}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            className="object-cover"
          />
        )}
      </div>
      <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
        <span className="font-mono text-[11px] tracking-wide text-accent">{frameLabel(index)}</span>
        {shot.kind === "film" && <span className="text-xs text-faint">moving image</span>}
      </figcaption>
      {shot.title && <p className="mt-1 font-serif text-lg italic leading-snug">{shot.title}</p>}
      {shot.caption && <p className="mt-1 text-sm leading-relaxed text-muted">{shot.caption}</p>}
      {shot.meta && <p className="mt-1 text-xs text-faint">{shot.meta}</p>}
    </figure>
  );
}
