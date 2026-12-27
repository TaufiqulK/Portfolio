import Image from "next/image";
import type { Project } from "@/data/types";
import { DISCIPLINES } from "@/lib/disciplines";
import { cn } from "@/lib/utils";

/**
 * Generated cover art: a small inline SVG per project (a few hundred bytes,
 * no image request) until a real screenshot is added via `project.cover`.
 */

type Pattern = "wave" | "packets" | "type" | "rays" | "hash" | "rings" | "chat" | "stars";

const PATTERN_BY_SLUG: Record<string, Pattern> = {
  wingman: "wave",
  "network-traffic-analyzer": "packets",
  portfolio: "type",
  "ray-tracer": "rays",
  "file-integrity-monitor": "hash",
  "music-api": "rings",
  pigeoncoop: "chat",
  "devoid-games": "stars",
};
const FALLBACK: Pattern[] = ["wave", "packets", "rings", "hash", "rays", "type"];

function seeded(slug: string) {
  let h = 2166136261;
  for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), h | 1);
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  };
}

function Art({ pattern, slug }: { pattern: Pattern; slug: string }) {
  const rand = seeded(slug);
  switch (pattern) {
    case "wave": {
      const bars = Array.from({ length: 56 }, (_, i) => {
        const env = Math.sin((i / 55) * Math.PI);
        const h = 6 + 150 * env * Math.abs(Math.sin(i * 0.55) * 0.6 + Math.sin(i * 0.21 + 1) * 0.4);
        return { x: 24 + i * 6.5, h, hot: i > 18 && i < 38 };
      });
      return (
        <>
          {bars.map((b, i) => (
            <rect key={i} x={b.x} y={125 - b.h / 2} width="3" height={b.h} rx="1.5" className={b.hot ? "fill-current" : "fill-faint/40"} />
          ))}
        </>
      );
    }
    case "packets": {
      const cells = [];
      for (let r = 0; r < 11; r++)
        for (let c = 0; c < 20; c++) {
          const hot = rand() < 0.07;
          cells.push(
            <rect key={`${r}-${c}`} x={22 + c * 18.4} y={26 + r * 18.4} width="11" height="11" rx="2" className={hot ? "fill-current" : "fill-faint/25"} />,
          );
        }
      return (
        <>
          {cells}
          <line x1="22" x2="378" y1="140" y2="140" strokeWidth="1.5" className="stroke-current" strokeDasharray="2 4" />
        </>
      );
    }
    case "type":
      return (
        <>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1="0" x2="400" y1={40 + i * 22} y2={40 + i * 22} className="stroke-faint/25" strokeWidth="1" />
          ))}
          <text x="200" y="172" textAnchor="middle" fontSize="150" fontStyle="italic" style={{ fontFamily: "var(--font-serif)" }} className="fill-current">
            Aa
          </text>
          <circle cx="292" cy="70" r="7" className="fill-current" />
        </>
      );
    case "rays":
      return (
        <>
          {Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1="40" y1="30" x2={150 + i * 18} y2={260} className="stroke-faint/30" strokeWidth="1" />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <circle key={i} cx={250 - i * 3} cy={140 - i * 3} r={78 - i * 10} className="fill-current" opacity={0.1 + i * 0.12} />
          ))}
          <ellipse cx="250" cy="226" rx="90" ry="9" className="fill-faint/25" />
        </>
      );
    case "hash": {
      const hex = "0123456789abcdef";
      const rows = Array.from({ length: 9 }, () => Array.from({ length: 32 }, () => hex[Math.floor(rand() * 16)]).join(""));
      return (
        <>
          {rows.map((row, i) => (
            <text key={i} x="28" y={46 + i * 21} fontSize="14" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }} className={i === 4 ? "fill-current" : "fill-faint/45"}>
              {row}
            </text>
          ))}
          <rect x="20" y="112" width="360" height="24" rx="4" fill="none" className="stroke-current" strokeWidth="1.25" />
        </>
      );
    }
    case "chat": {
      // Message bubbles; the "sent" ones are ciphertext.
      const hex = "0123456789abcdef";
      const rows = [
        { side: "l", w: 150 },
        { side: "r", w: 190 },
        { side: "l", w: 110 },
        { side: "r", w: 140 },
        { side: "l", w: 175 },
      ];
      return (
        <>
          {rows.map((m, i) => {
            const x = m.side === "l" ? 40 : 360 - m.w;
            const y = 28 + i * 40;
            const mine = m.side === "r";
            const glyphs = Array.from({ length: Math.floor(m.w / 11) }, () => hex[Math.floor(rand() * 16)]).join("");
            return (
              <g key={i}>
                <rect x={x} y={y} width={m.w} height="28" rx="14" className={mine ? "fill-current" : "fill-faint/25"} />
                <text x={x + 14} y={y + 18.5} fontSize="11" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }} className={mine ? "fill-paper" : "fill-faint"}>
                  {glyphs.slice(0, Math.floor((m.w - 24) / 8))}
                </text>
              </g>
            );
          })}
        </>
      );
    }
    case "stars": {
      // A starfield with Taurus drawn in: the game was "Taurus Trails".
      const field = Array.from({ length: 70 }, () => ({ x: rand() * 400, y: rand() * 250, r: 0.5 + rand() * 1.1 }));
      const pts: [number, number][] = [
        [80, 48], [118, 66], [168, 108], [186, 126], [206, 148], [226, 124], [238, 104], [302, 70], [336, 54],
      ];
      const path = "M80 48 L118 66 L168 108 L186 126 L206 148 L226 124 L238 104 L302 70 L336 54";
      return (
        <>
          {field.map((st, i) => (
            <circle key={i} cx={st.x} cy={st.y} r={st.r} className="fill-faint/50" />
          ))}
          <path d={path} fill="none" className="stroke-current" strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />
          <path d="M206 148 L232 196" fill="none" className="stroke-current" strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />
          {pts.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 4 ? 5 : 2.6} className="fill-current" />
          ))}
          {[[300, 186], [309, 181], [314, 191], [305, 195], [320, 184], [296, 194]].map(([x, y], i) => (
            <circle key={`p${i}`} cx={x} cy={y} r="1.7" className="fill-current" opacity="0.8" />
          ))}
          <circle cx="232" cy="196" r="2.6" className="fill-current" />
        </>
      );
    }
    case "rings":
      return (
        <>
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx="200" cy="125" r={18 + i * 9} fill="none" className={i === 6 ? "stroke-current" : "stroke-faint/30"} strokeWidth={i === 6 ? 2 : 1} />
          ))}
          <circle cx="200" cy="125" r="10" className="fill-current" />
        </>
      );
  }
}

export function ProjectCover({
  project,
  index = 0,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
  fit = "slice",
}: {
  project: Project;
  index?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** "meet" keeps the whole artwork visible in very wide frames. */
  fit?: "slice" | "meet";
}) {
  const primary = DISCIPLINES[project.disciplines[0] ?? "engineering"];
  const pattern = PATTERN_BY_SLUG[project.slug] ?? FALLBACK[index % FALLBACK.length];

  return (
    <div className={cn("relative overflow-hidden rounded-[6px] border border-line bg-sunken", primary.text, className)}>
      {project.cover ? (
        <Image
          src={project.cover}
          alt={`${project.title} preview`}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover"
        />
      ) : (
        <svg viewBox="0 0 400 250" preserveAspectRatio={`xMidYMid ${fit}`} aria-hidden className="absolute inset-0 size-full">
          <Art pattern={pattern} slug={project.slug} />
        </svg>
      )}
    </div>
  );
}
