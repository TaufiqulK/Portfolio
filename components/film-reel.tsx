import Link from "next/link";
import type { Shot } from "@/data/types";
import { LensFrame } from "@/components/lens-frame";

/**
 * An endless strip of negative that winds past on its own. Two identical
 * halves slide by -50%, so the loop is seamless; each frame is a multiple
 * of the 30px sprocket pitch so the holes never jump. Keyboard focus stops
 * the reel; the whole strip opens the Lens page.
 */
export function FilmReel({ shots }: { shots: Shot[] }) {
  const frames = (copy: number) =>
    shots.map((s, i) => (
      <LensFrame
        key={`${copy}-${s.src ?? i}`}
        shot={{ ...s, title: "", caption: "", meta: "" }}
        index={i}
        aspect="aspect-[3/2]"
        sizes="(max-width: 640px) 228px, 288px"
        className="w-[240px] shrink-0 pr-3 sm:w-[300px]"
      />
    ));

  return (
    <Link
      href="/lens"
      aria-label="See the reel deal: all photos and films on the Lens page"
      className="reel group relative block overflow-hidden outline-offset-4"
    >
      <div className="reel-track film-strip flex w-max">
        <div className="flex pl-3">{frames(0)}</div>
        <div aria-hidden className="flex pl-3">
          {frames(1)}
        </div>
      </div>
      <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[2px] bg-paper px-4 py-2 font-serif text-lg italic text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        See the reel deal
      </span>
    </Link>
  );
}
