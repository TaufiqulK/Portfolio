import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { lensIntro, shots } from "@/data/lens";
import { LensFrame } from "@/components/lens-frame";

export const metadata: Metadata = pageMeta("Lens", "Photography and film by Taufiqul Abrar Khan.", "/lens");

export default function LensPage() {
  return (
    <section className="container-page">
      <header className="grid gap-6 pb-16 pt-6 md:grid-cols-[1fr_22rem] md:items-end">
        <h1 className="display enter text-[clamp(2.8rem,7vw,5.5rem)]">{lensIntro.headline}</h1>
        <p className="enter leading-relaxed text-muted" style={{ "--i": 1 } as React.CSSProperties}>
          {lensIntro.body}
        </p>
      </header>

      {/* A contact sheet: prints laid out in columns, each with its edge number. */}
      <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        {shots.map((shot, i) => (
          <LensFrame
            key={shot.src ?? i}
            shot={shot}
            index={i}
            eager={i < 3}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="mb-10 break-inside-avoid"
          />
        ))}
      </div>
    </section>
  );
}
