"use client";

import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

// A disc, half lit: it turns over when the theme changes, like a moon phase.
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle color theme"
      title="Toggle theme"
      className={cn("af press inline-flex size-10 items-center justify-center text-muted hover:text-ink", className)}
    >
      <svg viewBox="0 0 20 20" className="size-[18px] transition-transform duration-700 ease-out-soft dark:rotate-180" aria-hidden>
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
