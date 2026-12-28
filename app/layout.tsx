import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { EasterEggs } from "@/components/easter-eggs";
import { CommandPalette, type PaletteItem } from "@/components/command-palette";
import { nav, site } from "@/data/site";
import { projects } from "@/data/projects";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Taufiqul Abrar Khan",
    "software engineer",
    "AI engineer",
    "cybersecurity",
    "Michigan State University",
    "computer science student",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} | ${site.role}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f5f3" },
    { media: "(prefers-color-scheme: dark)", color: "#111a1d" },
  ],
  colorScheme: "light dark",
};

const paletteItems: PaletteItem[] = [
  ...nav.map((n) => ({
    id: `page-${n.href}`,
    group: "Pages" as const,
    label: n.label,
    hint: n.href,
    href: n.href,
  })),
  ...projects.map((p) => ({
    id: `work-${p.slug}`,
    group: "Work" as const,
    label: p.title,
    hint: p.tech.slice(0, 2).join(" · "),
    href: `/projects/${p.slug}`,
    keywords: `${p.tagline} ${p.tech.join(" ")} ${p.disciplines.join(" ")}`,
  })),
  { id: "copy-email", group: "Actions", label: "Copy email address", hint: site.email, action: "copy-email", keywords: "contact mail" },
  { id: "resume", group: "Actions", label: "Download résumé", hint: "PDF", href: site.resume, external: true, keywords: "cv resume" },
  { id: "theme", group: "Actions", label: "Toggle light / dark", action: "toggle-theme", keywords: "theme dark light mode" },
  { id: "wingman-live", group: "Actions", label: "Talk to WingMan", hint: "live demo", href: projects.find((p) => p.slug === "wingman")?.links.live, external: true, keywords: "ai voice assistant demo chat live" },
  { id: "play", group: "Actions", label: "Play Debug Run", hint: "a tiny game", href: "/#play", keywords: "game fun play break jump" },
  { id: "flash", group: "Actions", label: "Say cheese", hint: "flash", action: "flash", keywords: "camera photo flash fun secret easter egg" },
  { id: "safelight", group: "Actions", label: "Turn on the safelight", hint: "darkroom", action: "safelight", keywords: "red secret fun photo darkroom easter egg" },
  { id: "github", group: "Elsewhere", label: "GitHub", hint: "TaufiqulK", href: site.socials.github, external: true },
  { id: "linkedin", group: "Elsewhere", label: "LinkedIn", href: site.socials.linkedin, external: true },
  { id: "instagram", group: "Elsewhere", label: "Instagram", hint: "someguywithacam", href: site.socials.instagram, external: true, keywords: "photos photography" },
  { id: "youtube", group: "Elsewhere", label: "YouTube", hint: "films", href: site.socials.youtube, external: true, keywords: "film video short" },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Computer Science Student & Software Engineer",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Michigan State University" },
  address: { "@type": "PostalAddress", addressLocality: "East Lansing", addressRegion: "MI", addressCountry: "US" },
  knowsAbout: ["Software Engineering", "Artificial Intelligence", "Cybersecurity", "Photography", "Marketing"],
  sameAs: [site.socials.github, site.socials.linkedin, site.socials.instagram, site.socials.youtube],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable}`}
    >
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-[2px] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteHeader />
          <main id="main" className="pt-24 sm:pt-28">
            {children}
          </main>
          <SiteFooter />
          <CommandPalette items={paletteItems} email={site.email} />
          <EasterEggs email={site.email} />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
