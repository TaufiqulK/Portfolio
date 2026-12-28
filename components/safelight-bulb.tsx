"use client";

import { turnOnSafelight } from "@/components/easter-eggs";

/** A dim red bulb, slightly off the grid, for anyone who missed the secret. */
export function SafelightBulb() {
  return (
    <button
      type="button"
      onClick={turnOnSafelight}
      aria-label="Turn on the safelight"
      title="Darkroom only"
      className="bulb block size-2.5 rounded-full"
    />
  );
}
