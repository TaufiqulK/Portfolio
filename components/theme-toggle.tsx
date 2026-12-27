"use client";

import { useId } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

// Light: an amber sun with rays. Dark: the rays fold away, an eclipse
// bites the disc into a mint crescent, and two small stars come out.
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mask = useId();
  const box = "[transform-box:fill-box] origin-center transition-all duration-700 ease-out-soft";
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle color theme"
      title="Toggle theme"
      className={cn("af press group inline-flex size-10 items-center justify-center", className)}
    >
      <svg viewBox="0 0 20 20" className="size-5 overflow-visible" aria-hidden>
        <mask id={mask}>
          <rect x="-4" y="-4" width="28" height="28" fill="white" />
          <circle
            cx="14"
            cy="6.5"
            r="5.2"
            fill="black"
            className={cn(box, "translate-x-[9px] -translate-y-[9px] dark:translate-x-0 dark:translate-y-0")}
          />
        </mask>
        <g
          className={cn(
            box,
            "stroke-[oklch(0.7_0.14_86)] group-hover:rotate-45 dark:-rotate-90 dark:scale-50 dark:opacity-0",
          )}
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            const c = Math.cos(a);
            const s = Math.sin(a);
            return <line key={i} x1={10 + c * 6.6} y1={10 + s * 6.6} x2={10 + c * 8.6} y2={10 + s * 8.6} />;
          })}
        </g>
        <circle
          cx="10"
          cy="10"
          r="4.4"
          mask={`url(#${mask})`}
          className={cn(box, "fill-[oklch(0.7_0.14_86)] dark:scale-[1.5] dark:fill-accent group-hover:dark:-rotate-12")}
        />
        <circle cx="16.8" cy="3.4" r="0.9" className={cn(box, "fill-accent scale-0 opacity-0 delay-150 dark:scale-100 dark:opacity-100")} />
        <circle cx="18.4" cy="8.6" r="0.6" className={cn(box, "fill-accent scale-0 opacity-0 delay-300 dark:scale-100 dark:opacity-100")} />
      </svg>
    </button>
  );
}
