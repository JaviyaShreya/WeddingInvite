import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Seeded random so procedural florals look the same on every visit. */
export function seeded(seed: number) {
  let s = (seed * 7919 + 13) % 2147483647;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export const mapUrl = (q: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

export function downloadIcs(ev: { title: string; start: string; end: string; venue: string; slug: string }) {
  const f = (d: string | number) => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nayan & Gopi//Wedding//EN",
    "BEGIN:VEVENT",
    `UID:${f(ev.start)}-${ev.slug}@nayan-gopi`,
    `DTSTAMP:${f(Date.now())}`,
    `DTSTART:${f(ev.start)}`,
    `DTEND:${f(ev.end)}`,
    `SUMMARY:${ev.title}`,
    `LOCATION:${ev.venue.replace(/,/g, "\\,")}`,
    "DESCRIPTION:Can't wait to celebrate with you!",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = `${ev.slug}-nayan-gopi.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
