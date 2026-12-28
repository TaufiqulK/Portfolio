"use client";

import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, CornerDownLeft, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { sayCheese, turnOnSafelight } from "@/components/easter-eggs";

export type PaletteItem = {
  id: string;
  group: "Pages" | "Work" | "Actions" | "Elsewhere";
  label: string;
  hint?: string;
  href?: string;
  external?: boolean;
  action?: "copy-email" | "toggle-theme" | "safelight" | "flash";
  keywords?: string;
};

export const OPEN_PALETTE_EVENT = "open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}

function isTypingTarget(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
}

export function CommandPalette({ items, email }: { items: PaletteItem[]; email: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return items;
    return items.filter((item) => {
      const hay = `${item.label} ${item.group} ${item.hint ?? ""} ${item.keywords ?? ""}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [items, query]);

  function open() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    setNotice(null);
    dialog.showModal();
    inputRef.current?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      } else if (e.key === "/" && !isTypingTarget(e.target) && !dialogRef.current?.open) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
    };
  }, []);

  async function run(item: PaletteItem | undefined) {
    if (!item) return;
    if (item.action === "copy-email") {
      try {
        await navigator.clipboard.writeText(email);
        setNotice(`Copied ${email}`);
        window.setTimeout(close, 900);
      } catch {
        window.location.href = `mailto:${email}`;
      }
      return;
    }
    if (item.action === "flash") {
      close();
      sayCheese();
      return;
    }
    if (item.action === "safelight") {
      close();
      turnOnSafelight();
      return;
    }
    if (item.action === "toggle-theme") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
      close();
      return;
    }
    if (item.href) {
      close();
      if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
      else router.push(item.href);
    }
  }

  function move(delta: number) {
    if (!results.length) return;
    const next = (active + delta + results.length) % results.length;
    setActive(next);
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${next}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      className="palette m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-[4px] border border-line bg-surface p-0 text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.35)]"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="size-4 shrink-0 text-faint" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              move(1);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              move(-1);
            } else if (e.key === "Enter") {
              e.preventDefault();
              run(results[active]);
            }
          }}
          placeholder="Jump to a page, project, or action…"
          aria-label="Search"
          aria-controls="palette-results"
          aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="true"
          autoComplete="off"
          spellCheck={false}
          className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-faint"
        />
        <kbd className="rounded-[2px] border border-line px-1.5 py-0.5 font-mono text-[11px] text-faint">Esc</kbd>
      </div>

      {results.length === 0 && (
        <p className="px-5 py-10 text-center text-sm text-muted">Nothing matches “{query}”. Try a project name or “email”.</p>
      )}
      <ul
        ref={listRef}
        id="palette-results"
        role="listbox"
        className="max-h-[min(60vh,24rem)] overflow-y-auto overscroll-contain p-2"
      >
        {results.map((item, i) => {
          const showGroup = i === 0 || results[i - 1].group !== item.group;
          return (
            <li key={item.id} role="presentation">
              {showGroup && (
                <div aria-hidden className="eyebrow px-3 pb-1.5 pt-3 text-xs">
                  {item.group}
                </div>
              )}
              <div
                id={`palette-${item.id}`}
                role="option"
                aria-selected={i === active}
                data-index={i}
                onMouseMove={() => i !== active && setActive(i)}
                onClick={() => run(item)}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 rounded-[2px] px-3 py-2.5 text-[15px]",
                  i === active ? "bg-sunken text-ink shadow-[inset_2px_0_0_var(--accent)]" : "text-muted",
                )}
              >
                <span className="truncate">
                  {item.label}
                  <span className="sr-only">, {item.group}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 text-xs text-faint">
                  {item.hint}
                  {item.external ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : i === active ? (
                    <CornerDownLeft className="size-3.5" />
                  ) : null}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs text-faint">
        <span aria-live="polite">{notice ?? "↑↓ to move · ↵ to open"}</span>
        <span className="font-mono">/ or Ctrl K</span>
      </div>
    </dialog>
  );
}
