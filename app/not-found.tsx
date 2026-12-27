import Link from "next/link";
import { btn } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[60vh] place-content-center text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="display mt-4 text-[clamp(2.6rem,7vw,5rem)]">This page is out of frame.</h1>
      <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted">
        The link may be old or mistyped. Head home, or press / to search the site.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className={btn.primary}>Go home</Link>
        <Link href="/projects" className={btn.ghost}>See the work</Link>
      </div>
    </section>
  );
}
