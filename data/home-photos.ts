import type { BubblePhoto } from "@/components/photo-bubbles";

// Hero cluster. Replace the files in /public/home/ (keep the names
// homephoto1.jpg … homephoto7.jpg; square crops around 600×600 work best),
// then fill in `alt` and an optional `title` shown under the cluster.
// homephoto1 sits in the middle and is enlarged when nothing is hovered.
export const homePhotos: BubblePhoto[] = [
  { src: "/home/homephoto1.jpg", alt: "City at night across the river" },
  { src: "/home/homephoto2.jpg", alt: "" },
  { src: "/home/homephoto3.jpg", alt: "" },
  { src: "/home/homephoto4.jpg", alt: "" },
  { src: "/home/homephoto5.jpg", alt: "" },
  { src: "/home/homephoto6.jpg", alt: "" },
  { src: "/home/homephoto7.jpg", alt: "" },
];
