// Global identity + config. Update `url` once the site is deployed so
// canonical links, the sitemap, and social cards point at the real domain.

export const site = {
  name: "Taufiqul Abrar Khan",
  firstName: "Taufiqul",
  initials: "TK",
  role: "Software Engineer · AI · Security",
  description:
    "Taufiqul Abrar Khan, a computer science student at Michigan State building AI systems, security tooling, and software people actually understand.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  location: "East Lansing, MI",
  timezone: "America/Detroit",
  email: "khantauf@msu.edu",
  resume: "/resume.pdf",
  availability: {
    open: true,
    label: "Open to Summer 2027 internships",
  },
  socials: {
    github: "https://github.com/TaufiqulK",
    // TODO: paste your LinkedIn profile URL
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/someguywithacam/",
    youtube: "https://www.youtube.com/@cynicalcloud/videos",
    filmPortfolio: "https://taufiqulabrarkhan.weebly.com/college-projects.html",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/lens", label: "Lens" },
  { href: "/contact", label: "Contact" },
] as const;
