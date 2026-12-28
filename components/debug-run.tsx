"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Debug Run: a tiny endless runner. The tk monogram rolls along a line of
 * code; jump the bugs, double-jump the firewalls, stay grounded under the
 * pop-ups, and collect commits. Canvas only, and the loop runs only while
 * a game is actually being played.
 */

type Kind = "bug" | "wall" | "popup";
type Obstacle = { kind: Kind; x: number; y: number; w: number; h: number; n: number };
type Commit = { x: number; y: number; got: boolean };
type Phase = "idle" | "playing" | "paused" | "over";

const H = 210;
const GROUND = 172;
const R = 14;
const PX = 64;
const GRAVITY = 2700;
const JUMP = -830;
const JUMP2 = -700;
const START_SPEED = 330;
const MAX_SPEED = 820;
const BEST_KEY = "debug-run-best";

const DEATH: Record<Kind, string> = {
  bug: "Hit a bug.",
  wall: "Blocked by the firewall.",
  popup: "Distracted by a pop-up.",
};

type Palette = { ink: string; muted: string; faint: string; line: string; paper: string; surface: string; accent: string; bug: string; serif: string };

function readPalette(): Palette {
  const cs = getComputedStyle(document.documentElement);
  const v = (n: string) => cs.getPropertyValue(n).trim();
  return {
    ink: v("--ink"),
    muted: v("--muted"),
    faint: v("--faint"),
    line: v("--line"),
    paper: v("--paper"),
    surface: v("--surface"),
    accent: v("--accent"),
    bug: v("--d-security"),
    serif: v("--font-serif") || "serif",
  };
}

export function DebugRun({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [message, setMessage] = useState("");
  const [best, setBest] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 600;
    let pal = readPalette();
    let raf = 0;
    let last = 0;
    let state: Phase = "idle";
    let inView = true;
    let bestScore = Number(localStorage.getItem(BEST_KEY) ?? 0) || 0;
    setBest(bestScore);

    // World
    let y = GROUND - R;
    let vy = 0;
    let jumps = 0;
    let holding = false;
    let speed = START_SPEED;
    let dist = 0;
    let commits = 0;
    let roll = 0;
    let nextGap = 420;
    let obstacles: Obstacle[] = [];
    let trail: Commit[] = [];
    const stars = Array.from({ length: 28 }, () => ({ x: Math.random() * 1600, y: 14 + Math.random() * 110, r: 0.6 + Math.random() }));

    const score = () => Math.floor(dist / 12) + commits * 25;
    const go = (p: Phase) => {
      state = p;
      setPhase(p);
    };

    function reset() {
      y = GROUND - R;
      vy = 0;
      jumps = 0;
      speed = START_SPEED;
      dist = 0;
      commits = 0;
      roll = 0;
      nextGap = 420;
      obstacles = [];
      trail = [];
    }

    function spawn() {
      const t = Math.random();
      const x = W + 20;
      const hard = Math.min(1, dist / 9000);
      if (t < 0.55 - hard * 0.15) {
        const n = 1 + Math.floor(Math.random() * (1 + hard * 2.2));
        obstacles.push({ kind: "bug", x, y: GROUND - 15, w: n * 22, h: 15, n });
      } else if (t < 0.82) {
        const h = 46 + Math.random() * 26 * (0.5 + hard);
        obstacles.push({ kind: "wall", x, y: GROUND - h, w: 16, h, n: 1 });
      } else {
        obstacles.push({ kind: "popup", x, y: GROUND - R * 2 - 30, w: 46, h: 26, n: 1 });
      }
      // A little arc of commits over some obstacles.
      if (Math.random() < 0.45) {
        const o = obstacles[obstacles.length - 1];
        const cx = o.x + o.w / 2;
        const top = o.kind === "popup" ? GROUND - 12 : o.y - 34;
        for (let i = -2; i <= 2; i++) trail.push({ x: cx + i * 20, y: top - (o.kind === "popup" ? 0 : (4 - i * i) * 6), got: false });
      }
      nextGap = speed * (0.62 + Math.random() * 0.75) + 60;
    }

    function jump() {
      if (state !== "playing") return;
      if (jumps === 0 && y >= GROUND - R - 0.5) {
        vy = JUMP;
        jumps = 1;
      } else if (jumps < 2) {
        vy = JUMP2;
        jumps = 2;
      }
    }

    function hits(o: Obstacle) {
      const cx = Math.max(o.x + 2, Math.min(PX, o.x + o.w - 2));
      const cy = Math.max(o.y + 2, Math.min(y, o.y + o.h));
      return (PX - cx) ** 2 + (y - cy) ** 2 < (R - 2) ** 2;
    }

    function update(dt: number) {
      speed = Math.min(MAX_SPEED, speed + dt * 9);
      const dx = speed * dt;
      dist += dx;
      roll += dx / R;

      vy += GRAVITY * dt * (vy < 0 && !holding ? 1.9 : 1);
      y += vy * dt;
      if (y >= GROUND - R) {
        y = GROUND - R;
        vy = 0;
        jumps = 0;
      }

      nextGap -= dx;
      if (nextGap <= 0) spawn();
      for (const o of obstacles) o.x -= dx;
      for (const c of trail) c.x -= dx;
      obstacles = obstacles.filter((o) => o.x + o.w > -20);
      trail = trail.filter((c) => c.x > -10);

      for (const c of trail) {
        if (!c.got && (c.x - PX) ** 2 + (c.y - y) ** 2 < (R + 5) ** 2) {
          c.got = true;
          commits++;
        }
      }
      const hit = obstacles.find(hits);
      if (hit) end(hit.kind);
    }

    function end(kind: Kind) {
      const s = score();
      const record = s > bestScore;
      if (record) {
        bestScore = s;
        localStorage.setItem(BEST_KEY, String(s));
        setBest(s);
      }
      setMessage(`${DEATH[kind]} ${s.toLocaleString()} lines shipped${record ? ", a new best" : ""}.`);
      go("over");
    }

    function draw(time: number) {
      ctx!.clearRect(0, 0, W, H);

      // Far field: slow dots, like a night shoot.
      ctx!.fillStyle = pal.faint;
      ctx!.globalAlpha = 0.45;
      for (const s of stars) {
        const sx = (((s.x - dist * 0.12) % 1600) + 1600) % 1600;
        if (sx < W) {
          ctx!.beginPath();
          ctx!.arc(sx, s.y, s.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      ctx!.globalAlpha = 1;

      // Ground: a line of code, with ticks that scroll past.
      ctx!.strokeStyle = pal.line;
      ctx!.lineWidth = 1.5;
      ctx!.beginPath();
      ctx!.moveTo(0, GROUND + 0.5);
      ctx!.lineTo(W, GROUND + 0.5);
      ctx!.stroke();
      ctx!.fillStyle = pal.faint;
      ctx!.globalAlpha = 0.5;
      for (let gx = -(dist % 46); gx < W; gx += 46) {
        ctx!.fillRect(gx, GROUND + 9, 14 + ((gx + dist) % 3) * 6, 2);
      }
      ctx!.globalAlpha = 1;

      // Commits
      ctx!.fillStyle = pal.accent;
      for (const c of trail) {
        if (c.got) continue;
        ctx!.beginPath();
        ctx!.arc(c.x, c.y, 4, 0, Math.PI * 2);
        ctx!.fill();
      }

      for (const o of obstacles) {
        if (o.kind === "bug") {
          for (let i = 0; i < o.n; i++) {
            const bx = o.x + i * 22 + 11;
            const by = GROUND - 7;
            const step = Math.sin(time / 70 + i) * 2;
            ctx!.strokeStyle = pal.bug;
            ctx!.lineWidth = 1.5;
            for (const side of [-1, 1]) {
              for (const k of [-5, 0, 5]) {
                ctx!.beginPath();
                ctx!.moveTo(bx + k, by);
                ctx!.lineTo(bx + k + (k === 0 ? step : -step) * side * 0.6, by + 7 * side * (side > 0 ? 1 : 0.9));
                ctx!.stroke();
              }
            }
            ctx!.fillStyle = pal.bug;
            ctx!.beginPath();
            ctx!.ellipse(bx, by - 1, 9, 6.5, 0, 0, Math.PI * 2);
            ctx!.fill();
            ctx!.beginPath();
            ctx!.arc(bx - 9, by - 2, 3.5, 0, Math.PI * 2);
            ctx!.fill();
            ctx!.strokeStyle = pal.paper;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(bx, by - 7);
            ctx!.lineTo(bx, by + 5);
            ctx!.stroke();
          }
        } else if (o.kind === "wall") {
          ctx!.fillStyle = pal.bug;
          ctx!.fillRect(o.x, o.y, o.w, o.h);
          ctx!.strokeStyle = pal.paper;
          ctx!.lineWidth = 1;
          for (let by = o.y + 8, row = 0; by < GROUND; by += 8, row++) {
            ctx!.beginPath();
            ctx!.moveTo(o.x, by);
            ctx!.lineTo(o.x + o.w, by);
            ctx!.moveTo(o.x + (row % 2 ? 5 : 11), by - 8);
            ctx!.lineTo(o.x + (row % 2 ? 5 : 11), by);
            ctx!.stroke();
          }
        } else {
          const bob = Math.sin(time / 260 + o.x / 50) * 2;
          ctx!.fillStyle = pal.surface;
          ctx!.strokeStyle = pal.ink;
          ctx!.lineWidth = 1.25;
          ctx!.beginPath();
          ctx!.roundRect(o.x, o.y + bob, o.w, o.h, 3);
          ctx!.fill();
          ctx!.stroke();
          ctx!.beginPath();
          ctx!.moveTo(o.x, o.y + bob + 7);
          ctx!.lineTo(o.x + o.w, o.y + bob + 7);
          ctx!.stroke();
          ctx!.fillStyle = pal.bug;
          ctx!.font = "bold 11px ui-sans-serif, system-ui";
          ctx!.textAlign = "center";
          ctx!.fillText("!", o.x + o.w / 2, o.y + bob + 21);
          ctx!.fillStyle = pal.ink;
          ctx!.font = "7px ui-sans-serif, system-ui";
          ctx!.fillText("×", o.x + o.w - 5, o.y + bob + 6);
        }
      }

      // The player: the tk monogram, rolling.
      ctx!.save();
      ctx!.translate(PX, y);
      if (y < GROUND - R - 1) {
        // a soft shadow on the ground while airborne
        ctx!.restore();
        ctx!.fillStyle = pal.faint;
        ctx!.globalAlpha = 0.25;
        const k = Math.max(0.3, 1 - (GROUND - R - y) / 140);
        ctx!.beginPath();
        ctx!.ellipse(PX, GROUND + 1, R * k, 2.5 * k, 0, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.globalAlpha = 1;
        ctx!.save();
        ctx!.translate(PX, y);
      }
      ctx!.rotate(roll);
      ctx!.fillStyle = pal.paper;
      ctx!.strokeStyle = pal.ink;
      ctx!.lineWidth = 2;
      ctx!.beginPath();
      ctx!.arc(0, 0, R, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.stroke();
      ctx!.fillStyle = pal.ink;
      ctx!.font = `italic 15px ${pal.serif}`;
      ctx!.textAlign = "center";
      ctx!.textBaseline = "middle";
      ctx!.fillText("tk", 0, 0.5);
      ctx!.textBaseline = "alphabetic";
      ctx!.restore();
    }

    function frame(t: number) {
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      update(dt);
      draw(t);
      if (scoreRef.current) scoreRef.current.textContent = score().toLocaleString();
      raf = state === "playing" ? requestAnimationFrame(frame) : 0;
    }

    function start() {
      if (state === "playing") return;
      if (state !== "paused") reset();
      go("playing");
      last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    }

    function pause() {
      if (state !== "playing") return;
      go("paused");
      cancelAnimationFrame(raf);
      raf = 0;
    }

    function press() {
      if (state === "playing") jump();
      else {
        start();
        jump();
      }
      holding = true;
    }

    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = wrap!.clientWidth;
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      canvas!.style.height = `${H}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (state !== "playing") draw(performance.now());
    }

    const onKey = (e: KeyboardEvent) => {
      const isJump = e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW";
      if (!isJump) return;
      const focused = document.activeElement === wrap;
      if (!(focused || (state === "playing" && inView))) return;
      e.preventDefault();
      if (e.type === "keydown") {
        if (!e.repeat) press();
      } else holding = false;
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      wrap.focus({ preventScroll: true });
      press();
    };
    const onUp = () => (holding = false);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) pause();
    });
    io.observe(wrap);
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const themeWatch = new MutationObserver(() => {
      pal = readPalette();
      if (state !== "playing") draw(performance.now());
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const onHidden = () => document.hidden && pause();

    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("visibilitychange", onHidden);
    document.fonts?.ready.then(() => {
      pal = readPalette();
      if (state !== "playing") draw(performance.now());
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);

  return (
    <div className={cn("select-none", className)}>
      <div className="mb-3 flex items-baseline justify-between gap-4 text-sm">
        <p className="text-muted">
          <span ref={scoreRef} className="font-serif text-2xl tabular-nums text-ink">
            0
          </span>{" "}
          lines shipped
        </p>
        <p className="text-faint">
          Best <span className="tabular-nums text-ink">{best.toLocaleString()}</span>
        </p>
      </div>
      <div
        ref={wrapRef}
        tabIndex={0}
        role="group"
        aria-label="Debug Run, a small game. Press space or tap to jump; press twice to double jump."
        aria-describedby="debug-run-status"
        className="relative cursor-pointer touch-manipulation overflow-hidden rounded-[4px] border border-line bg-surface"
      >
        <canvas ref={canvasRef} className="block w-full" style={{ height: H }} />
        {phase !== "playing" && (
          <div className="pointer-events-none absolute inset-0 grid place-content-center bg-surface/70 px-6 text-center">
            <p className="display text-2xl sm:text-3xl">
              {phase === "over" ? "Run it back?" : phase === "paused" ? "Paused." : "Debug Run"}
            </p>
            <p className="mt-2 text-sm text-muted">
              {phase === "over" ? message : "Jump the bugs, double-jump the firewalls, stay low under pop-ups."}
            </p>
            <p className="mt-3 text-xs text-faint">
              <span className="[@media(hover:hover)]:hidden">Tap to {phase === "idle" ? "play" : "go"}</span>
              <span className="hidden [@media(hover:hover)]:inline">
                Click or press <kbd className="rounded-[2px] border border-line px-1 font-mono">Space</kbd> to{" "}
                {phase === "idle" ? "play" : "go"}
              </span>
            </p>
          </div>
        )}
      </div>
      <p id="debug-run-status" aria-live="polite" className="sr-only">
        {phase === "over" ? message : ""}
      </p>
    </div>
  );
}
