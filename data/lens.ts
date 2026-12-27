// Photography & film for /lens and the home page contact sheet.
// The images in /public/lens/ (lensphoto1.jpg … lensphoto8.jpg) are stock
// placeholders: replace the files with your own (keep the names, or change
// `src`), then fill in `title`, `caption` and `meta`. Empty strings are hidden.
// Each entry has a title/caption idea in a comment.
import type { Shot } from "./types";

export const lensIntro: { headline: string; body: string } = {
  headline: "Seeing is a skill.",
  body:
    "Photography taught me to notice what most people walk past, decide what belongs in the frame, and cut everything else. It’s the same discipline behind a clean interface, a focused product, and a message that lands.",
};

export const shots: Shot[] = [
  // idea: "Monsoon, Dhaka". Rain, rickshaws, and a city that never slows down.
  { src: "/lens/lensphoto1.jpg", title: "", caption: "", kind: "photo", aspect: "landscape" },
  // idea: "First snow". Campus goes quiet the morning after.
  { src: "/lens/lensphoto2.jpg", title: "", caption: "", kind: "photo", aspect: "portrait" },
  // idea: "Night shift". Neon, reflections, and long shadows after dark.
  { src: "/lens/lensphoto3.jpg", title: "", caption: "", kind: "photo", aspect: "square" },
  // idea: "In transit". A short film about the space between two homes.
  { src: "/lens/lensphoto4.jpg", title: "", caption: "", kind: "film", aspect: "landscape" },
  // idea: "Street geometry". Lines, light, and the people who move through them.
  { src: "/lens/lensphoto5.jpg", title: "", caption: "", kind: "photo", aspect: "portrait" },
  // idea: "Golden hour". Ten minutes of perfect light, caught in time.
  { src: "/lens/lensphoto6.jpg", title: "", caption: "", kind: "photo", aspect: "landscape" },
  // idea: "Motion study". Experiments in pace, rhythm, and the cut.
  { src: "/lens/lensphoto7.jpg", title: "", caption: "", kind: "film", aspect: "square" },
  // idea: "Portrait, unposed". The moment just before someone notices the camera.
  { src: "/lens/lensphoto8.jpg", title: "", caption: "", kind: "photo", aspect: "portrait" },
];
