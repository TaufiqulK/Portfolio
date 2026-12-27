import type { Discipline } from "@/data/types";
import { DISCIPLINES } from "@/lib/disciplines";
import { cn } from "@/lib/utils";

export function DisciplineTag({ id, className }: { id: Discipline; className?: string }) {
  const d = DISCIPLINES[id];
  return (
    <span className={cn("eyebrow inline-flex items-center gap-1.5", className)}>
      <span className={cn("inline-block size-1.5 rounded-full", d.bg)} aria-hidden />
      {d.short}
    </span>
  );
}
