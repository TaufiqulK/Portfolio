import type { Certification, Role } from "./types";

export const experience: Role[] = [
  {
    org: "Pubali Bank Ltd.",
    orgUrl: "https://www.pubalibangladesh.com",
    role: "Security Operations Center (SOC) Intern",
    location: "Dhaka, Bangladesh",
    period: "Jun 2026 – Jul 2026",
    type: "work",
    summary: "Frontline security operations inside a commercial bank’s SOC.",
    bullets: [
      "Investigated security events and alerts in IBM QRadar SIEM, triaging incidents and escalating high-priority findings according to established SOC procedures.",
      "Developed and modified Python scripts on the SOC’s SOAR platform to automate incident response workflows, reducing manual effort on repetitive alerts.",
      "Supported Privileged Access Management (PAM) operations, including monitoring access requests and reviewing privileged sessions.",
      "Conducted dark web and open-source threat intelligence research with Cyble Vision to surface risks relevant to bank assets.",
    ],
    tags: ["IBM QRadar", "SOAR", "Python", "PAM", "Threat intelligence", "Incident response"],
  },
  {
    org: "Lubnan Trade Consortium Ltd.",
    role: "Accounting Operations Assistant",
    location: "Dhaka, Bangladesh",
    period: "May 2023 – Aug 2025 · Summers",
    type: "work",
    summary: "Technical and workflow support for a finance team serving 3,000+ employees.",
    bullets: [
      "Provided daily technical and workflow support to a finance team serving 3,000+ employees, coordinating with staff and vendors to resolve software and access issues quickly.",
      "Documented recurring issues and standardized templates and shared-drive organization, reducing repeat problems and cutting time spent on routine support requests.",
    ],
    tags: ["Technical support", "Documentation", "Process improvement", "Vendor coordination"],
  },
  {
    org: "Michigan State University",
    orgUrl: "https://msu.edu",
    role: "B.S. Computer Science",
    location: "East Lansing, MI",
    period: "Expected Dec 2027",
    type: "education",
    summary: "Computer science, with a focus on AI, systems, and security.",
    bullets: [
      "GPA 3.65 / 4.00.",
      "Relevant coursework: Data Structures and Algorithms, Object-Oriented Programming (C++, Java), Discrete Structures, Computer Architecture, Computer Systems.",
      "Activities: Spartan Hackers, Artificial Intelligence Club, SpartaHack.",
    ],
  },
  // TODO: confirm start date for Spartan Hackers membership
  {
    org: "Spartan Hackers",
    role: "Member",
    location: "East Lansing, MI",
    period: "Present",
    type: "leadership",
    bullets: [
      "Active member of MSU’s student tech community; take part in workshops on web development, capture-the-flag (CTF) challenges, and collaborative projects.",
    ],
    tags: ["CTFs", "Web development", "Community"],
  },
  {
    org: "SpartaHack X",
    role: "Competitor",
    location: "East Lansing, MI",
    period: "Jan 2025",
    type: "leadership",
    bullets: [
      "Competed in MSU’s flagship 36-hour hackathon, taking an idea from concept to working build under a hard deadline.",
      "Built Devoid Games with a small team: a real-time multiplayer party game in React, Firebase, and Three.js, deployed before the deadline.",
    ],
    tags: ["Hackathon", "Rapid prototyping", "React", "Firebase"],
  },
];

export const certifications: Certification[] = [
  {
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    year: "2025",
    status: "earned",
  },
  // TODO: update if earned
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    year: "In progress",
    status: "in-progress",
  },
];
