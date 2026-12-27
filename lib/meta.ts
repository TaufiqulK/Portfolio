import type { Metadata } from "next";
import { site } from "@/data/site";

/** Per-page metadata with matching Open Graph / Twitter cards. */
export function pageMeta(title: string, description: string, path: string, type: "website" | "article" = "website"): Metadata {
  const full = `${title} · ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, title: full, description, url: path, siteName: site.name, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
  };
}
