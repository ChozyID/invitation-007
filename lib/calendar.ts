import type { wedding } from "@/data/wedding";

type WeddingEvent = (typeof wedding.events)[number];

const toCalendarDate = (iso: string) =>
  new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

export function getGoogleCalendarUrl(event: WeddingEvent, coupleName: string) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} ${coupleName}`,
    dates: `${toCalendarDate(event.start)}/${toCalendarDate(event.end)}`,
    details: `Pernikahan ${coupleName}`,
    location: `${event.venue}, ${event.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
