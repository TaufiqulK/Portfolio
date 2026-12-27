import type { Pillar, Stat } from "./types";

export const hero: {
  eyebrow: string;
  headline: [string, string]; // statement, then a quieter italic follow-through line
  lede: string;
} = {
  eyebrow: "Computer Science · Michigan State · AI & Security",
  headline: ["Building secure, intelligent software,", "and the story behind it."],
  lede:
    "I’m a computer science student at Michigan State building real-time AI and security tools. I care as much about why software matters as how it works — and I’m heading toward business and marketing to close that gap.",
};

export const pillars: Pillar[] = [
  {
    id: "engineering",
    title: "Software Engineering",
    kicker: "Systems that ship",
    body:
      "Clean, well-structured software from the data layer up. I like small, sharp tools that do one job reliably.",
    tools: ["Python", "C/C++", "Java", "React", "Flask"],
  },
  {
    id: "ai",
    title: "Applied AI",
    kicker: "Real-time, multimodal",
    body:
      "Voice and vision systems that respond fast enough to feel natural. I treat latency as part of the product, not an afterthought.",
    tools: ["LLM pipelines", "Speech-to-text", "Text-to-speech", "Computer vision", "WebRTC"],
  },
  {
    id: "security",
    title: "Cybersecurity",
    kicker: "Defense in practice",
    body:
      "Hands-on SOC experience triaging alerts and automating response at a bank. I build detection tools with an analyst’s needs in mind.",
    tools: ["IBM QRadar", "SOAR", "Wireshark", "Nmap", "Scapy"],
  },
  {
    id: "visual",
    title: "Photography & Film",
    kicker: "An eye for the frame",
    body:
      "Photography taught me composition, restraint, and attention to detail. I bring the same eye to interfaces and to the way a product is shown.",
    tools: ["Photography", "Video editing", "Composition", "Visual storytelling"],
  },
  {
    id: "business",
    title: "Business & Marketing",
    kicker: "The next chapter",
    body:
      "Where I’m headed. I’m building toward a master’s in business and marketing, because great products still have to be understood, positioned, and chosen.",
    tools: ["Positioning", "Product storytelling", "Brand thinking", "User empathy"],
  },
];

export const stats: Stat[] = [
  { value: "~2s", label: "end-to-end voice latency in WingMan" },
  { value: "30 FPS", label: "real-time vision layer target" },
  { value: "3,000+", label: "employees served by the finance team I supported" },
  { value: "3.65", label: "GPA in Computer Science at MSU" },
];

export const credentials: string[] = [
  "Michigan State University",
  "SOC Intern · Pubali Bank",
  "Google Cybersecurity Certificate",
  "SpartaHack X",
  "Spartan Hackers",
  "MSU AI Club",
];

export const principles: { title: string; body: string }[] = [
  {
    title: "Speed is a feature",
    body:
      "Users feel latency before they notice anything else. I budget for it from the first line of code.",
  },
  {
    title: "Clarity over cleverness",
    body:
      "Code, interfaces, and copy should be obvious on first read. If it needs a manual, it isn’t done.",
  },
  {
    title: "Secure by default",
    body:
      "Security is cheapest when it’s designed in. I think about how a system fails before I think about how it scales.",
  },
  {
    title: "Ship, then sharpen",
    body:
      "A working version teaches more than a perfect plan. I build the smallest useful thing, then iterate in the open.",
  },
];

export const about: {
  intro: string[];
  businessAngle: string;
} = {
  intro: [
    "I grew up in Dhaka, Bangladesh, and came to Michigan State to study computer science. I’ve always been the person who takes things apart to see how they work — now I build them, from real-time AI assistants to network monitoring tools.",
    "In the summer of 2026 I interned in the Security Operations Center at Pubali Bank, triaging SIEM alerts, automating incident response with Python, and researching threats to the bank’s assets. Before that, I spent three summers supporting a finance team that served more than 3,000 employees. Both taught me the same thing: technology only matters when it makes someone’s work easier.",
    "Outside of code, I’m usually behind a camera. Photography and film trained my eye for composition and story — and convinced me that how something is presented is part of what it is.",
  ],
  businessAngle:
    "Why would an engineer want a master’s in business and marketing? Because products win when they’re understood. I’ve seen good tools go unused because no one explained why they mattered, and simple ones succeed because someone did. I want to be the engineer who can build the system, and then make the case for it — to users, to teams, and to the market.",
};

export const now: { label: string; value: string }[] = [
  {
    label: "Building",
    value: "WingMan — adding session memory and a real-time vision layer to a voice-first AI assistant.",
  },
  {
    label: "Studying",
    value: "CompTIA Security+, alongside computer science coursework at Michigan State.",
  },
  {
    label: "Shooting",
    value: "Street and campus photography — learning to say more with fewer frames.",
  },
  {
    label: "Exploring",
    value: "Product marketing: how technical products get positioned, explained, and chosen.",
  },
];

export const closing: { headline: string; body: string } = {
  headline: "Let’s build something worth explaining.",
  body:
    "I’m open to internships and collaborations in AI, software engineering, and security — and to conversations with anyone working where technology meets the market. Email is the fastest way to reach me.",
};
