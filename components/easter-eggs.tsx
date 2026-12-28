"use client";

import { useEffect, useRef, useState } from "react";

export const SAFELIGHT_EVENT = "safelight";
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const DURATION = 6000;

export function turnOnSafelight() {
  window.dispatchEvent(new Event(SAFELIGHT_EVENT));
}

/**
 * Small surprises:
 * - The Konami code (or "Turn on the safelight" in the palette) bathes the
 *   page in darkroom red for a few seconds.
 * - A note in the console for anyone curious enough to open it.
 */
export function EasterEggs({ email }: { email: string }) {
  const [on, setOn] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const light = () => {
      setOn(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setOn(false), DURATION);
    };
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        light();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(SAFELIGHT_EVENT, light);

    console.log(
      "%cHi, curious one.%c\nIf you read consoles for fun, we should talk: " +
        email +
        "\nAlso: try the Konami code, or press / and search for “safelight”.",
      "font: italic 20px Georgia, serif; color: #2f8f83",
      "font: 13px system-ui, sans-serif; line-height: 1.6",
    );

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(SAFELIGHT_EVENT, light);
      window.clearTimeout(timer.current);
    };
  }, [email]);

  return (
    <>
      <div aria-hidden data-on={on} className="safelight" />
      <p role="status" className="sr-only">
        {on ? "Safelight on." : ""}
      </p>
      {on && (
        <p className="enter pointer-events-none fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 whitespace-nowrap rounded-[2px] bg-ink px-4 py-2 font-serif text-sm italic text-paper">
          Safelight on. Developing…
        </p>
      )}
    </>
  );
}
