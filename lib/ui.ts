// Shared class recipes so buttons look identical everywhere.
export const btn = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-[transform,background-color] duration-300 ease-out-soft hover:-translate-y-0.5 active:translate-y-0",
  accent:
    "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-transform duration-300 ease-out-soft hover:-translate-y-0.5 active:translate-y-0",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-ink transition-colors duration-300 hover:border-ink",
  quiet:
    "inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink",
};
