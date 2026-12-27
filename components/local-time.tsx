"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: site.timezone,
  hour: "numeric",
  minute: "2-digit",
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 20_000);
  return () => window.clearInterval(id);
}
const getSnapshot = () => formatter.format(new Date());
const getServerSnapshot = () => null;

/** Live local time in East Lansing. Renders a placeholder on the server. */
export function LocalTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <span className={cn("inline-block min-w-[4.6em] tabular-nums", className)} suppressHydrationWarning>
      {time ?? "--:--"}
    </span>
  );
}
