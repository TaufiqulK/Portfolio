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

type Note = NonNullable<Shot["note"]>;

const shot = (n: string, aspect: Shot["aspect"], alt: string, s: string, note: Note): Shot => ({
  src: `/lens/${n}.jpg`,
  title: "",
  caption: "",
  kind: "photo",
  aspect,
  alt,
  series: s,
  note,
});

const sore = (i: number, aspect: Shot["aspect"], alt: string, note: Note) => shot(`sore-eyes-${i}`, aspect, alt, "sore-eyes", note);
const modern = (i: number, aspect: Shot["aspect"], alt: string, note: Note) => shot(`modernism-${i}`, aspect, alt, "modernism", note);

// The notes only appear when a print is opened: a title, a line or two, and
// a grease-pencil mark like the ones scribbled on a contact sheet.
export const shots: Shot[] = [
  sore(1, "landscape", "Sun breaking through mackerel clouds over a quiet beach", {
    title: "Mackerel sky",
    body: "The sun took its time getting through. The clouds did the composing; I just held still.",
    mark: "keeper",
  }),
  modern(1, "landscape", "A red classic sports car parked outside lit shop windows at night", {
    title: "Red, after hours",
    body: "Parked in front of the shop lights like it was waiting for its own portrait. The 21st century, admiring the 20th.",
    mark: "print 8×10",
  }),
  sore(2, "landscape", "A grey heron standing in the shallows by dark rocks", {
    title: "Standing order",
    body: "Some subjects pose. This one simply refused to move, which is the same thing if you’re patient.",
    mark: "sharp!",
  }),
  modern(2, "portrait", "A glass residential tower rising into an overcast sky", {
    title: "Stacked",
    body: "Every window the same, all the way up. Shot from the bottom, because that’s where most of us stand.",
    mark: "look up",
  }),
  sore(3, "portrait", "A lit cloud resting above a dark mountain ridge at dusk", {
    title: "One cloud left",
    body: "Everything below the ridge had already gone dark. One cloud was still catching the sun, so that’s where the frame went.",
    mark: "fav",
  }),
  modern(3, "landscape", "A blue muscle car in a wet parking lot under a storm sky with a gold horizon", {
    title: "Weather report",
    body: "Storm overhead, gold on the horizon, and a car parked right where the light split.",
    mark: "lucky",
  }),
  sore(4, "landscape", "Open sea under towering summer clouds", {
    title: "Open water",
    body: "Half sky, half sea. The horizon needed straightening; the clouds didn’t need a thing.",
    mark: "level ✓",
  }),
  modern(4, "portrait", "A wind turbine against a deep blue sky and white clouds", {
    title: "Runs on air",
    body: "Modernism’s best argument for itself: a machine that only asks for the wind.",
    mark: "blue!",
  }),
  sore(5, "portrait", "A sea of clouds at sunset, seen from a plane window", {
    title: "Window seat",
    body: "Worth every cramped minute. A plane window is its own kind of filter.",
    mark: "keeper",
  }),
  modern(5, "landscape", "Black and white: tall trees in a park", {
    title: "Still standing",
    body: "Black and white, because the trees were already doing the contrast. They were here long before anything else in this series.",
    mark: "B&W ✓",
  }),
  sore(6, "portrait", "Storm clouds over hills and a city skyline", {
    title: "Before the rain",
    body: "The kind of grey that makes a whole city go quiet. I kept the ground dark so the sky could do the talking.",
    mark: "moody",
  }),
  modern(6, "portrait", "Power lines and contrails crossing a clear winter sky", {
    title: "Crossed lines",
    body: "Wires below, contrails above. Two networks, both man-made, tangled across the same patch of sky.",
    mark: "crop?",
  }),
];

export const films: Film[] = [
  {
    title: "Let Down",
    kind: "Music video",
    year: 2025,
    note: "A fan music video for Radiohead’s “Let Down”.",
    youtube: "QSEkg4kfHU8",
    advisory: "Depicts themes of self-harm and suicidal ideation. If you need support, call or text 988 in the US.",
  },
  {
    title: "The Heist",
    kind: "Short film",
    year: 2025,
    note: "A five-minute satire of Hollywood heist clichés, made as the final project for a directing class.",
    youtube: "SQFf5bDYcqg",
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

export const poster = {
  src: "/lens/spark-of-wonder.jpg",
  width: 533,
  height: 800,
  title: "Spark of Wonder",
  note: "An imaginary movie poster about Tesla and Edison, made in Adobe Photoshop for a class project.",
  alt: "Imaginary movie poster titled Spark of Wonder: two actors' faces on either side of a glowing electrical coil",
};

export const writing: { title: string; kind: string; href: string }[] = [
  { title: "Dissonance", kind: "Screenplay", href: "https://taufiqulabrarkhan.weebly.com/uploads/1/5/0/7/150720217/dissonance_script_pdf.pdf" },
  { title: "Short screenplay", kind: "Screenplay", href: "https://taufiqulabrarkhan.weebly.com/uploads/1/5/0/7/150720217/khan_screenwriting.pdf" },
  { title: "Campfire Stories", kind: "Audio folio", href: "https://audio.com/taufiqul-abrar-khan/audio/campfire" },
];
