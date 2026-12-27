// Shared class recipes so buttons look identical everywhere.
// Square-cornered like a print label; hover brings up the viewfinder ticks (.af).
export const btn = {
  primary:
    "af press inline-flex items-center justify-center gap-2.5 rounded-[2px] bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-accent hover:text-accent-ink",
  ghost:
    "af press inline-flex items-center justify-center gap-2.5 rounded-[2px] border border-line px-5 py-3 text-sm text-ink hover:border-ink",
  quiet: "ruled inline-flex w-fit items-center gap-1.5 text-sm text-muted hover:text-ink",
};
