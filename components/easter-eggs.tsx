"use client";

import { useEffect, useRef, useState } from "react";

export const SAFELIGHT_EVENT = "safelight";
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const DURATION = 6000;

export const FLASH_EVENT = "camera-flash";

export function turnOnSafelight() {
  window.dispatchEvent(new Event(SAFELIGHT_EVENT));
}

export function sayCheese() {
  window.dispatchEvent(new Event(FLASH_EVENT));
}

function isTyping(el: EventTarget | null) {
  return el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
}

/**
 * Small surprises:
 * - The Konami code (or "Turn on the safelight" in the palette) bathes the
 *   page in darkroom red for a few seconds.
 * - Typing "cheese" anywhere (or "Say cheese" in the palette) fires a
 *   camera flash. Reduced motion gets the caption without the flash.
 * - Leave the tab and its title says the film is still developing.
 * - A note in the console for anyone curious enough to open it.
 */
export function EasterEggs({ email }: { email: string }) {
  const [on, setOn] = useState(false);
  const [flash, setFlash] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const flashTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const light = () => {
      setOn(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setOn(false), DURATION);
    };
    const shoot = () => {
      setFlash((n) => n + 1);
      window.clearTimeout(flashTimer.current);
      flashTimer.current = window.setTimeout(() => setFlash(0), 2200);
    };
    let typed = "";
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key.length === 1 && !isTyping(e.target) && !e.metaKey && !e.ctrlKey) {
        typed = (typed + key).slice(-6);
        if (typed === "cheese") {
          typed = "";
          shoot();
        }
      }
      pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        light();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(SAFELIGHT_EVENT, light);
    window.addEventListener(FLASH_EVENT, shoot);

    let awayTitle: string | null = null;
    const onVisibility = () => {
      if (document.hidden) {
        awayTitle = document.title;
        document.title = "Still developing…";
      } else if (awayTitle !== null) {
        document.title = awayTitle;
        awayTitle = null;
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    console.log(
      "%cHi, curious one.%c\nIf you read consoles for fun, we should talk: " +
        email +
        "\nAlso: try the Konami code, or type “cheese”.",
      "font: italic 20px Georgia, serif; color: #2f8f83",
      "font: 13px system-ui, sans-serif; line-height: 1.6",
    );

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(SAFELIGHT_EVENT, light);
      window.removeEventListener(FLASH_EVENT, shoot);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(timer.current);
      window.clearTimeout(flashTimer.current);
    };
  }, [email]);

  return (
    <>
      <div aria-hidden data-on={on} className="safelight" />
      {flash > 0 && <div key={flash} aria-hidden className="camera-flash" />}
      <p role="status" className="sr-only">
        {on ? "Safelight on." : flash ? "Say cheese." : ""}
      </p>
      {flash > 0 && !on && (
        <p className="enter pointer-events-none fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 whitespace-nowrap rounded-[2px] bg-ink px-4 py-2 font-serif text-sm italic text-paper">
          Got it. You look great.
        </p>
      )}
      {on && (
        <p className="enter pointer-events-none fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 whitespace-nowrap rounded-[2px] bg-ink px-4 py-2 font-serif text-sm italic text-paper">
          Safelight on. Developing…
        </p>
      )}
    </>
  );
}
