import Link from "next/link";
import { btn } from "@/lib/ui";
import { DebugRun } from "@/components/debug-run";

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[60vh] content-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-4 text-[clamp(2.6rem,7vw,5rem)]">This page is out of frame.</h1>
        <p className="mt-5 max-w-md leading-relaxed text-muted">
          The link may be old or mistyped. Head home, press / to search, or stay a while and play.
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className={btn.primary}>Go home</Link>
          <Link href="/projects" className={btn.ghost}>See the work</Link>
        </div>
      </div>
      <DebugRun />
    </section>
  );
}
