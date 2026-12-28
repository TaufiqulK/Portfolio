// Photography & film for /lens and the home page film reel.
// Photos come from the two series on the original film/photo portfolio.
// Titles and captions are optional: empty strings are hidden.
import type { Film, Shot } from "./types";

export const lensIntro: { headline: string; body: string } = {
  headline: "Seeing is a skill.",
  body:
    "Photography taught me to notice what most people walk past, decide what belongs in the frame, and cut everything else. It’s the same discipline behind a clean interface, a focused product, and a message that lands.",
};

export const series: { id: string; title: string; note: string }[] = [
  { id: "sore-eyes", title: "Sights for Sore Eyes", note: "Coastlines, ridgelines, and skies worth stopping for." },
  { id: "modernism", title: "21st Century: A Jab at Modernism", note: "Steel, glass, and machines, and the nature they crowd out." },
];

const shot = (n: string, aspect: Shot["aspect"], alt: string, s: string): Shot => ({
  src: `/lens/${n}.jpg`,
  title: "",
  caption: "",
  kind: "photo",
  aspect,
  alt,
  series: s,
});

const sore = (i: number, aspect: Shot["aspect"], alt: string) => shot(`sore-eyes-${i}`, aspect, alt, "sore-eyes");
const modern = (i: number, aspect: Shot["aspect"], alt: string) => shot(`modernism-${i}`, aspect, alt, "modernism");

export const shots: Shot[] = [
  sore(1, "landscape", "Sun breaking through mackerel clouds over a quiet beach"),
  modern(1, "landscape", "A red classic sports car parked outside lit shop windows at night"),
  sore(2, "landscape", "A grey heron standing in the shallows by dark rocks"),
  modern(2, "portrait", "A glass residential tower rising into an overcast sky"),
  sore(3, "portrait", "A lit cloud resting above a dark mountain ridge at dusk"),
  modern(3, "landscape", "A blue muscle car in a wet parking lot under a storm sky with a gold horizon"),
  sore(4, "landscape", "Open sea under towering summer clouds"),
  modern(4, "portrait", "A wind turbine against a deep blue sky and white clouds"),
  sore(5, "portrait", "A sea of clouds at sunset, seen from a plane window"),
  modern(5, "landscape", "Black and white: tall trees in a park with a figure on a bench"),
  sore(6, "portrait", "Storm clouds over hills and a city skyline"),
  modern(6, "portrait", "Power lines and contrails crossing a clear winter sky"),
];

export const films: Film[] = [
  {
    title: "The Heist",
    kind: "Short film",
    year: 2025,
    note: "A five-minute satire of Hollywood heist clichés, made as the final project for a directing class in my film minor.",
    youtube: "SQFf5bDYcqg",
  },
  {
    title: "Let Down",
    kind: "Music video",
    year: 2025,
    note: "A fan music video for Radiohead’s “Let Down”.",
    youtube: "QSEkg4kfHU8",
    advisory: "Depicts themes of self-harm and suicidal ideation. If you need support, call or text 988 in the US.",
  },
  {
    title: "Passion Project",
    kind: "Mini documentary",
    year: 2024,
    note: "A short documentary on video game design, made for CAS 112.",
    youtube: "YlOP5oovukI",
  },
  {
    title: "Music Video",
    kind: "Music video",
    year: 2024,
    note: "A music video made for CAS 112.",
    youtube: "LDOYmBAHc5M",
  },
  {
    title: "Team short film",
    kind: "Short film, team project",
    note: "A short film made with a team, hosted on MSU MediaSpace.",
    href: "https://mediaspace.msu.edu/media/Vickery_Filmscene/1_0jsepsdc",
  },
];

export const writing: { title: string; kind: string; href: string }[] = [
  { title: "Dissonance", kind: "Screenplay", href: "https://taufiqulabrarkhan.weebly.com/uploads/1/5/0/7/150720217/dissonance_script_pdf.pdf" },
  { title: "Short screenplay", kind: "Screenplay", href: "https://taufiqulabrarkhan.weebly.com/uploads/1/5/0/7/150720217/khan_screenwriting.pdf" },
  { title: "Campfire Stories", kind: "Audio folio", href: "https://audio.com/taufiqul-abrar-khan/audio/campfire" },
];
