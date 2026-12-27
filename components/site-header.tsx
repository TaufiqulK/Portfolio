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
  pill.style.transform = `translateX(${el.offsetLeft}px)`;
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
      className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4"
    >
      <div className="container-page">
        <div className="flex h-14 items-center justify-between gap-2 rounded-full border border-line bg-paper/90 pl-2.5 pr-2 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.25)] backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-paper">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 rounded-full pr-2 text-ink"
            aria-label={`${site.name} — home`}
          >
            <Monogram className="size-8" />
            <span className="hidden text-[15px] font-medium tracking-tight sm:inline">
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
                className="absolute left-0 top-0 h-full rounded-full bg-sunken opacity-0 ring-1 ring-line transition-[transform,width,opacity] duration-300 ease-out-soft"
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
                      "relative z-10 rounded-full px-4 py-2 text-sm transition-colors",
                      active ? "text-ink" : "text-muted hover:text-ink",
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
              className="inline-flex h-10 items-center gap-2 rounded-full px-2.5 text-muted transition-colors hover:bg-sunken hover:text-ink"
            >
              <Search className="size-[18px]" strokeWidth={1.75} />
              <kbd className="hidden rounded border border-line px-1.5 py-px font-mono text-[11px] [@media(hover:hover)]:lg:inline">
                /
              </kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-ink md:hidden"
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
            className="enter mt-2 overflow-hidden rounded-3xl border border-line bg-surface p-2 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.3)] md:hidden"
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
                    "block rounded-2xl px-4 py-3.5",
                    active ? "bg-sunken text-ink" : "text-muted",
                  )}
                >
                  <span className="display text-2xl">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
