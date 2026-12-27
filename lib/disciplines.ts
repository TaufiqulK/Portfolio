import type { Discipline } from "@/data/types";

export const DISCIPLINES: Record<
  Discipline,
  { label: string; short: string; text: string; bg: string; border: string }
> = {
  engineering: {
    label: "Software Engineering",
    short: "Engineering",
    text: "text-engineering",
    bg: "bg-engineering",
    border: "border-engineering",
  },
  ai: {
    label: "Artificial Intelligence",
    short: "AI",
    text: "text-ai",
    bg: "bg-ai",
    border: "border-ai",
  },
  security: {
    label: "Cybersecurity",
    short: "Security",
    text: "text-security",
    bg: "bg-security",
    border: "border-security",
  },
  visual: {
    label: "Photography & Film",
    short: "Visual",
    text: "text-visual",
    bg: "bg-visual",
    border: "border-visual",
  },
  business: {
    label: "Business & Marketing",
    short: "Business",
    text: "text-business",
    bg: "bg-business",
    border: "border-business",
  },
};

export const DISCIPLINE_ORDER: Discipline[] = [
  "engineering",
  "ai",
  "security",
  "visual",
  "business",
];
