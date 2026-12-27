"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A loose cluster of round prints with a fisheye focus: the print nearest
 * the cursor (or finger) swells to about half the cluster's width and turns
 * to colour, and the rest shrink and pack snugly around it.
 *
 * Why it can't wobble: sizes are a pure function of a smoothed focus point
 * measured against each print's fixed *home*, never its current position.
 * Positions are then solved from those sizes (spring home, lean toward the
 * focus, push apart on overlap). Nothing flows back from position to size,
 * so there is no feedback loop and the layout always settles.
 *
 * Performance: 7 elements, no React state. The loop runs only while
 * something is moving, then stops. The idle drift is a CSS animation on the
 * compositor.
 */

export type BubblePhoto = { src: string; alt: string; title?: string };

type Vec = { x: number; y: number };
type Sim = { pos: Vec[]; r: number[]; focus: Vec };

// All units are fractions of the cluster's width, origin at the centre.
const MAX_D = 0.45; // diameter of a print at the focus
const MIN_D = 0.19; // base diameter far from the focus
const FALLOFF = 0.2;
const GAP = 0.012;
const BOUND = 0.5;
const FOCUS_EASE = 0.085; // how quickly the focus glides after the pointer
const SENSE_R = 0.5; // pointer sensing stops at the circle inside the ring of text
const RETURN_DELAY_MS = 90; // tiny grace period so brushing the edge doesn't trigger a return
const TOUCH_RETURN_MS = 1800; // touch: linger on the chosen print before gliding back

const deg = (d: number, r: number): Vec => ({
  x: Math.cos((d * Math.PI) / 180) * r,
  y: Math.sin((d * Math.PI) / 180) * r,
});

// Deliberately uneven: no two angles or distances repeat.
const HOMES: Vec[] = [
  { x: 0.014, y: -0.01 },
  deg(-62, 0.31),
  deg(-3, 0.3),
  deg(58, 0.315),
  deg(121, 0.3),
  deg(178, 0.322),
  deg(236, 0.296),
];
// Each print's size personality.
const WEIGHT = [1, 0.94, 1.07, 0.88, 1.02, 1.1, 0.92];
const COUNT = HOMES.length;

/** 0…1: how strongly the focus point acts on print i (home-based, so stable). */
function influence(i: number, focus: Vec) {
  const d = Math.hypot(HOMES[i].x - focus.x, HOMES[i].y - focus.y);
  return Math.exp(-((d / FALLOFF) ** 2));
}

function step(sim: Sim, target: Vec, ease: number) {
  const { pos, r, focus } = sim;
  focus.x += (target.x - focus.x) * ease;
  focus.y += (target.y - focus.y) * ease;

  for (let i = 0; i < COUNT; i++) {
    const small = MIN_D * WEIGHT[i];
    const goal = (small + (MAX_D - small) * influence(i, focus)) / 2;
    r[i] += (goal - r[i]) * 0.3;
  }

  // Spring home, and lean gently toward the focus point so the small prints
  // tuck in around whichever one is large.
  for (let i = 0; i < COUNT; i++) {
    const p = pos[i];
    const lean = 0.05 * (1 - influence(i, focus));
    p.x += (HOMES[i].x - p.x) * 0.07 + (focus.x - p.x) * lean;
    p.y += (HOMES[i].y - p.y) * 0.07 + (focus.y - p.y) * lean;
  }

  // Resolve overlaps; larger prints are heavier and move less.
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const a = pos[i];
        const b = pos[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1e-6;
        const min = r[i] + r[j] + GAP;
        if (d >= min) continue;
        const overlap = min - d;
        const wi = r[i] * r[i];
        const wj = r[j] * r[j];
        dx /= d;
        dy /= d;
        a.x -= dx * overlap * (wj / (wi + wj));
        a.y -= dy * overlap * (wj / (wi + wj));
        b.x += dx * overlap * (wi / (wi + wj));
        b.y += dy * overlap * (wi / (wi + wj));
      }
    }
    for (let i = 0; i < COUNT; i++) {
      const p = pos[i];
      const lim = BOUND - r[i] - 0.004;
      const d = Math.hypot(p.x, p.y);
      if (d > lim) {
        p.x *= lim / d;
        p.y *= lim / d;
      }
    }
  }
}

function settle(target: Vec, from?: Sim): Sim {
  const sim: Sim = from ?? {
    pos: HOMES.map((h) => ({ ...h })),
    r: WEIGHT.map((w) => (MIN_D * w) / 2),
    focus: { ...target },
  };
  for (let k = 0; k < 300; k++) step(sim, target, 0.3);
  return sim;
}

/** Index of the print the focus is on, with a little hysteresis. */
function focusedIndex(focus: Vec, current: number) {
  let best = current;
  let bestInf = influence(current, focus) * 1.08;
  for (let i = 0; i < COUNT; i++) {
    const inf = influence(i, focus);
    if (inf > bestInf) {
      best = i;
      bestInf = inf;
    }
  }
  return best;
}

// Resting layout, computed the same way on server and client so the first
// paint is already correct.
const REST = settle({ x: 0, y: 0 });

function bubbleTransform(p: Vec, r: number) {
  const tx = ((p.x / MAX_D) * 100 - 50).toFixed(2);
  const ty = ((p.y / MAX_D) * 100 - 50).toFixed(2);
  return `translate(${tx}%, ${ty}%) scale(${((2 * r) / MAX_D).toFixed(4)})`;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function PhotoBubbles({ photos, className }: { photos: BubblePhoto[]; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bracketRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const items = photos.slice(0, COUNT);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = itemRefs.current;
    const titles = photos.map((p) => p.title ?? "");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sim: Sim = { pos: REST.pos.map((p) => ({ ...p })), r: [...REST.r], focus: { ...REST.focus } };
    const target: Vec = { x: 0, y: 0 };
    // The brackets glide on their own so they ease between prints rather than jump.
    const bracket = { x: REST.pos[0].x, y: REST.pos[0].y, r: REST.r[0] };
    let focused = 0;
    let frame = 0;
    let frames = 0;
    let timer = 0;
    let touching = false;
    let inside = false;
    // When the pointer leaves, the focus travels back to the centre along a
    // path, as if the cursor were drawn inward across the prints.
    let glide: { x0: number; y0: number; t0: number; dur: number } | null = null;

    const paint = () => {
      for (let i = 0; i < COUNT; i++) {
        const el = nodes[i];
        if (!el) continue;
        el.style.transform = bubbleTransform(sim.pos[i], sim.r[i]);
        el.style.zIndex = String(Math.round(sim.r[i] * 1000));
      }
      const next = focusedIndex(sim.focus, focused);
      if (next !== focused) {
        nodes[focused]?.setAttribute("data-focus", "false");
        nodes[next]?.setAttribute("data-focus", "true");
        focused = next;
        if (counterRef.current) counterRef.current.textContent = pad(next + 1);
        if (titleRef.current) titleRef.current.textContent = titles[next] ?? "";
      }
      const k = reduceMotion ? 1 : 0.16;
      bracket.x += (sim.pos[focused].x - bracket.x) * k;
      bracket.y += (sim.pos[focused].y - bracket.y) * k;
      bracket.r += (sim.r[focused] - bracket.r) * k;
      if (bracketRef.current) bracketRef.current.style.transform = bubbleTransform(bracket, bracket.r * 1.1);
    };

    const tick = () => {
      if (glide) {
        const t = Math.min(1, (performance.now() - glide.t0) / glide.dur);
        const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2; // ease in-out
        target.x = glide.x0 * (1 - e);
        target.y = glide.y0 * (1 - e);
        if (t >= 1) glide = null;
      }
      const before = sim.pos.flatMap((p) => [p.x, p.y]).concat(sim.r, [bracket.x, bracket.y]);
      if (reduceMotion) settle(target, sim);
      else step(sim, target, FOCUS_EASE);
      paint();
      const after = sim.pos.flatMap((p) => [p.x, p.y]).concat(sim.r, [bracket.x, bracket.y]);
      const moving = !reduceMotion && (glide !== null || before.some((v, i) => Math.abs(v - after[i]) > 1e-4));
      // Safety cap: a settle never needs more than a few hundred frames.
      frame = moving && ++frames < 900 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      frames = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const aimAt = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      let x = (e.clientX - rect.left) / rect.width - 0.5;
      let y = (e.clientY - rect.top) / rect.height - 0.5;
      const d = Math.hypot(x, y);
      if (e.pointerType === "mouse" && d > SENSE_R) {
        // Outside the circle: behave exactly as if the pointer had left.
        if (inside) {
          inside = false;
          returnHome(RETURN_DELAY_MS);
        }
        return;
      }
      inside = true;
      window.clearTimeout(timer);
      glide = null;
      if (d > 0.36) {
        x *= 0.36 / d;
        y *= 0.36 / d;
      }
      target.x = x;
      target.y = y;
      kick();
    };
    const returnHome = (delay: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const d = Math.hypot(target.x, target.y);
        if (d < 1e-3) return;
        glide = { x0: target.x, y0: target.y, t0: performance.now(), dur: 380 + 2000 * d };
        kick();
      }, delay);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || touching) aimAt(e);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      touching = true;
      aimAt(e);
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      touching = false;
      returnHome(TOUCH_RETURN_MS);
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !inside) return;
      inside = false;
      returnHome(RETURN_DELAY_MS);
    };
    const onFocusIn = (e: FocusEvent) => {
      const i = nodes.indexOf(e.target as HTMLDivElement);
      if (i === -1) return;
      window.clearTimeout(timer);
      glide = null;
      target.x = HOMES[i].x;
      target.y = HOMES[i].y;
      kick();
    };
    const onFocusOut = () => returnHome(RETURN_DELAY_MS);

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [photos]);

  return (
    <figure className={cn("relative", className)}>
      <div className="relative p-[7%]">
        {/* Circular type, like the lettering on a lens barrel. */}
        <svg viewBox="0 0 200 200" aria-hidden className="pointer-events-none absolute inset-0 size-full text-faint">
          <defs>
            <path id="bubble-ring" d="M100,100 m-93,0 a93,93 0 1,1 186,0 a93,93 0 1,1 -186,0" />
          </defs>
          <text fontSize="5.4" letterSpacing="2.1" className="fill-current" style={{ fontFamily: "var(--font-sans)" }}>
            <textPath href="#bubble-ring">
              Selected frames from Dhaka, East Lansing, and everywhere in between. Move across the prints to bring one into focus.
            </textPath>
          </text>
        </svg>

        <div
          ref={rootRef}
          role="group"
          aria-label="Photographs. Hover, drag, or tab through to bring one into focus."
          className="relative isolate aspect-square w-full touch-pan-y select-none"
        >
          {items.map((photo, i) => (
            <div
              key={photo.src}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              tabIndex={0}
              aria-label={photo.alt || `Photograph ${i + 1}`}
              data-focus={i === 0}
              suppressHydrationWarning
              className="group absolute left-1/2 top-1/2 aspect-square rounded-full outline-offset-4"
              style={{
                width: `${MAX_D * 100}%`,
                transform: bubbleTransform(REST.pos[i], REST.r[i]),
                zIndex: Math.round(REST.r[i] * 1000),
              }}
            >
              <div
                className="drift relative size-full overflow-hidden rounded-full bg-sunken ring-[3px] ring-paper"
                style={{ "--drift-dur": `${9 + ((i * 7) % 6)}s`, "--drift-delay": `${-i * 1.9}s` } as React.CSSProperties}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 45vw, 260px"
                  preload={i === 0}
                  loading="eager"
                  draggable={false}
                  className="pointer-events-none object-cover grayscale-[90%] contrast-[1.05] transition-[filter] duration-700 group-data-[focus=true]:grayscale-0 group-data-[focus=true]:contrast-100"
                />
              </div>
            </div>
          ))}

          {/* Viewfinder focus brackets that follow the focused print. */}
          <div
            ref={bracketRef}
            aria-hidden
            suppressHydrationWarning
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square text-accent"
            style={{
              width: `${MAX_D * 100}%`,
              transform: bubbleTransform(REST.pos[0], REST.r[0] * 1.1),
              zIndex: 1000,
            }}
          >
            <svg viewBox="0 0 100 100" className="size-full overflow-visible">
              <g fill="none" stroke="currentColor" strokeWidth="0.9">
                <path d="M0 12 V0 H12" />
                <path d="M88 0 H100 V12" />
                <path d="M100 88 V100 H88" />
                <path d="M12 100 H0 V88" />
                <path d="M47 50 H53 M50 47 V53" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <figcaption className="mt-1 flex items-baseline justify-between gap-4 px-[7%] text-sm text-muted">
        <span className="font-serif italic">
          Frame <span ref={counterRef}>01</span> of {pad(items.length)}
          <span ref={titleRef} className="ml-2 not-italic text-faint">
            {items[0]?.title ?? ""}
          </span>
        </span>
        <span className="text-xs text-faint">
          <span className="hidden [@media(hover:hover)]:inline">Hover</span>
          <span className="[@media(hover:hover)]:hidden">Drag</span> to explore
        </span>
      </figcaption>
    </figure>
  );
}
