// Content schema for the whole site. Every page reads from `data/*`, so
// editing copy never means touching components.

export type Discipline = "engineering" | "ai" | "security" | "visual" | "business";

export type Link = { label: string; href: string };

export type Stat = {
  value: string; // e.g. "~2s", "3,000+", "3.65"
  label: string; // e.g. "voice-to-voice latency"
};

export type Pillar = {
  id: Discipline;
  title: string; // e.g. "Software Engineering"
  kicker: string; // 2–4 word hook, e.g. "Systems that ship"
  body: string; // 1–2 sentences
  tools: string[]; // 3–5 items
};

export type Project = {
  slug: string;
  title: string;
  tagline: string; // one line, < 70 chars
  summary: string; // 1–2 sentences for cards
  period: string; // e.g. "Dec 2025 – Present"
  year: number; // for sorting
  status: "In progress" | "Shipped" | "Archived";
  role: string; // e.g. "Solo builder"
  disciplines: Discipline[];
  tech: string[];
  featured?: boolean;
  metrics: Stat[]; // 0–3, real numbers only
  links: {
    source?: string;
    live?: string;
    liveLabel?: string; // button text for the live link, default "Visit"
    liveNote?: string; // a line under the buttons, e.g. when a demo may be offline
  };
  screenshot?: { src: string; alt: string; caption: string; width: number; height: number };
  cover?: string; // optional /public path; a generated cover is used otherwise
  caseStudy: {
    problem: string; // paragraph
    approach: string[]; // 3–5 bullets
    outcome: string; // paragraph
    learnings: string[]; // 2–4 bullets
    next?: string[]; // optional roadmap bullets
  };
};

export type Role = {
  org: string;
  orgUrl?: string;
  role: string;
  location: string;
  period: string;
  type: "work" | "education" | "leadership";
  summary?: string; // one-line framing of the role
  bullets: string[];
  tags?: string[];
};

export type Certification = {
  name: string;
  issuer: string;
  year: string; // e.g. "2025" or "In progress"
  status: "earned" | "in-progress";
};

export type SkillGroup = { title: string; items: string[] };

export type Shot = {
  src?: string; // /public path once real photos exist
  title: string;
  caption: string;
  kind: "photo" | "film";
  aspect: "landscape" | "portrait" | "square";
  meta?: string; // e.g. "35mm · f/1.8 · 1/250"
  alt?: string; // describes the image for screen readers
  series?: string; // id of the series it belongs to
  /** Shown only when the print is opened: the darkroom notes. */
  note?: { title: string; body: string; mark: string };
};

export type Film = {
  title: string;
  kind: string; // "Short film", "Music video", …
  year?: number;
  note: string; // one line on what it is
  youtube?: string; // video id, played in place
  href?: string; // or a link out, for films hosted elsewhere
  advisory?: string; // content note shown before playing
};
