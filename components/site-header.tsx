"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { Monogram } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { openCommandPalette } from "@/components/command-palette";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function activeLink(nav: HTMLElement | null) {
  return nav?.querySelector('[aria-current="page"]');
}

function placePill(pill: HTMLElement | null, el: Element | null | undefined, animate: boolean) {
  if (!pill) return;
  if (!(el instanceof HTMLElement)) {
    pill.style.opacity = "0";
    return;
  }
  pill.style.transition = animate ? "" : "none";
  pill.style.opacity = "1";
  pill.style.width = `${el.offsetWidth}px`;
  pill.style.height = `${el.offsetHeight}px`;
  pill.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
}

export function SiteHeader() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so any navigation
  // (links, back/forward) closes it without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const menuOpen = openAt === pathname;
  const setMenuOpen = (open: boolean) => setOpenAt(open ? pathname : null);
  const navRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const mounted = useRef(false);

  // Sliding pill: positioned imperatively (no re-renders, compositor-only transform).
  const moveTo = (el: Element | null | undefined, animate = true) =>
    placePill(pillRef.current, el, animate);
  const moveToActive = (animate = true) =>
    placePill(pillRef.current, activeLink(navRef.current), animate);

  useLayoutEffect(() => {
    placePill(pillRef.current, activeLink(navRef.current), mounted.current);
    mounted.current = true;
  }, [pathname]);

  useEffect(() => {
    const realign = () => placePill(pillRef.current, activeLink(navRef.current), false);
    document.fonts?.ready.then(realign);
    window.addEventListener("resize", realign);
    return () => window.removeEventListener("resize", realign);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 pt-1 backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-paper"
    >
      <div className="container-page">
        <div className="flex h-14 items-center justify-between gap-2">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="af press -ml-1 flex items-center gap-2.5 px-1 py-1 pr-2 text-ink"
            aria-label={`${site.name}, home`}
          >
            <Monogram className="size-8" />
            <span className="hidden font-serif text-lg tracking-tight sm:inline">
              {site.firstName}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <div
              ref={navRef}
              className="relative flex items-center"
              onMouseLeave={() => moveToActive()}
            >
              <span
                ref={pillRef}
                aria-hidden
                className="brackets pointer-events-none absolute left-0 top-0 opacity-0 transition-[transform,width,height,opacity] duration-500 ease-out-soft"
              />
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={(e) => moveTo(e.currentTarget)}
                    onFocus={(e) => moveTo(e.currentTarget)}
                    onBlur={() => moveToActive()}
                    className={cn(
                      "relative z-10 px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-none",
                      active ? "text-ink" : "text-muted hover:text-ink focus-visible:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              className="af press inline-flex h-10 items-center gap-2 px-2.5 text-muted hover:text-ink"
            >
              <Search className="size-[18px]" strokeWidth={1.75} />
              <kbd className="hidden rounded-[2px] border border-line px-1.5 py-px font-mono text-[11px] [@media(hover:hover)]:lg:inline">
                /
              </kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              className="af press inline-flex size-10 items-center justify-center text-muted hover:text-ink md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="enter -mx-1 border-t border-line pb-4 pt-2 md:hidden"
          >
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-baseline justify-between border-b border-line/70 px-1 py-3.5 last:border-b-0",
                    active ? "text-ink" : "text-muted",
                  )}
                >
                  <span className={cn("display text-3xl", active && "italic")}>{item.label}</span>
                  {active && <span className="text-xs text-accent">you are here</span>}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
