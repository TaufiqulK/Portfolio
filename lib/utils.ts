import { clsx, type ClassValue } from "clsx";

// Plain class joining. (tailwind-merge was dropped to save ~7 KB of client JS;
// components avoid passing conflicting utilities instead.)
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
