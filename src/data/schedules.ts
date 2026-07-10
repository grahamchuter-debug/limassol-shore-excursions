import type { ScheduleEntry, ShipSchedulePort } from "./types";
import {
  filterEntriesByMonth,
  filterEntriesByYear,
  getMonthsWithEntries,
  type ScheduleYear,
} from "@/lib/schedule-utils";
import limassolSchedule from "./imported-schedules/limassol.json";

const SCHEDULE_FAQS = [
  {
    question: "How accurate are Limassol cruise ship schedules?",
    answer:
      "Schedules are compiled from published timetables and updated periodically. Times and berths can change — confirm with your cruise line before booking excursions.",
  },
  {
    question: "How do I plan Kourion around my ship's arrival time?",
    answer:
      "Book the earliest coastal excursion slot on multi-ship days. Morning arrivals should head west to Kourion rather than lingering at the marina first.",
  },
  {
    question: "Can I visit Troodos on a short port call?",
    answer:
      "Calls under 8–9 usable hours are tight for Troodos — choose half-day Kourion or Best of Cyprus instead. Standard 8–11 hour calls suit the coastal classic; long calls open mountain options.",
  },
];

const SCHEDULE_TIPS = [
  "Check how many ships share your port day before booking popular coastal combos",
  "Start Kourion tours before 09:30 on multi-ship days",
  "Allow 60–90 minute return buffer to Limassol New Port",
  "Troodos needs a long call — do not force it onto a short schedule",
];

export const schedulePorts: ShipSchedulePort[] = [
  {
    slug: "limassol",
    name: "Limassol",
    country: "Cyprus",
    seoTitle: "Limassol Cruise Ship Schedule 2026",
    metaDescription:
      "Limassol cruise ship schedule — see which ships call at Limassol New Port and plan Cyprus shore excursions around published arrival and departure times.",
    intro:
      "Limassol is the Gateway to Cyprus on Eastern Mediterranean itineraries. Check scheduled arrivals and departures before booking shore excursions — Kourion and coastal combo crowd patterns depend on how many ships share your day.",
    description: "Cyprus cruise gateway — Kourion, Aphrodite's Rock and Troodos from Limassol New Port.",
    scheduleOverview:
      "Peak cruise traffic April through October, with heaviest calls June to September on Eastern Mediterranean itineraries calling at the Island of Aphrodite.",
    planningTips: SCHEDULE_TIPS,
    faqs: SCHEDULE_FAQS,
  },
];

const scheduleData: Record<string, ScheduleEntry[]> = {
  limassol: limassolSchedule as ScheduleEntry[],
};

export function getSchedulePortBySlug(slug: string): ShipSchedulePort | undefined {
  return schedulePorts.find((p) => p.slug === slug);
}

export function getAllSchedulePortSlugs(): string[] {
  return schedulePorts.map((p) => p.slug);
}

export function getScheduleEntries(slug: string): ScheduleEntry[] {
  return scheduleData[slug] ?? [];
}

export function getScheduleEntryCount(slug: string): number {
  return getScheduleEntries(slug).length;
}

export function getScheduleEntriesForYear(slug: string, year: ScheduleYear): ScheduleEntry[] {
  return filterEntriesByYear(getScheduleEntries(slug), year);
}

export function getScheduleEntriesForMonth(slug: string, monthKey: string): ScheduleEntry[] {
  return filterEntriesByMonth(getScheduleEntries(slug), monthKey);
}

export function getVerifiedMonthKeys(slug: string): string[] {
  return getMonthsWithEntries(getScheduleEntries(slug));
}

export function searchSchedulesByShip(query: string): { portSlug: string; entries: ScheduleEntry[] }[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const results: { portSlug: string; entries: ScheduleEntry[] }[] = [];
  for (const port of schedulePorts) {
    const matches = getScheduleEntries(port.slug).filter(
      (e) => e.ship.toLowerCase().includes(q) || e.cruiseLine.toLowerCase().includes(q),
    );
    if (matches.length) results.push({ portSlug: port.slug, entries: matches });
  }
  return results;
}

export function getTodayTomorrowEntries(slug: string): { today: ScheduleEntry[]; tomorrow: ScheduleEntry[] } {
  const entries = getScheduleEntries(slug);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return {
    today: entries.filter((e) => e.date === fmt(today)),
    tomorrow: entries.filter((e) => e.date === fmt(tomorrow)),
  };
}
