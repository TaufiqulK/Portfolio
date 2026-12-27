import Link from "next/link";
import { btn } from "@/lib/ui";

export function SectionHeading({
  title,
  intro,
  action,
}: {
  title: string;
  intro?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-10 grid gap-6 border-t border-line pt-8 md:mb-14 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <h2 className="display max-w-3xl text-4xl sm:text-5xl">{title}</h2>
        {intro && <p className="mt-4 max-w-xl leading-relaxed text-muted">{intro}</p>}
      </div>
      {action && (
        <Link href={action.href} className={`${btn.quiet} self-end font-serif text-lg italic text-ink`}>
          {action.label}
        </Link>
      )}
    </div>
  );
}
