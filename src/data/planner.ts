import { excursions } from "./excursions";

export interface PlannerInput {
  timeframe: "short" | "standard" | "long";
  arrivalTime?: string;
  departureTime?: string;
  adults: number;
  children: number;
  interests: string[];
  mobility: "full" | "some" | "limited";
  budget: "budget" | "mid" | "premium";
  style: "guided" | "mix" | "diy";
}

export interface PlannerLink {
  label: string;
  href: string;
  why: string;
}

export interface PlannerResult {
  headline: string;
  summary: string;
  excursions: PlannerLink[];
  transfers: PlannerLink[];
  stay: PlannerLink[];
  logistics: PlannerLink[];
  dayPlan: { time: string; text: string }[];
}

export const INTEREST_OPTIONS = [
  { id: "ancient-history", label: "Ancient history & Kourion" },
  { id: "mythology", label: "Aphrodite & mythology" },
  { id: "castles", label: "Castles & Crusaders" },
  { id: "wine", label: "Wine villages & Commandaria" },
  { id: "mountains", label: "Troodos Mountains" },
  { id: "photography", label: "Photography" },
  { id: "food", label: "Cypriot food & halloumi" },
  { id: "city", label: "Limassol marina & old town" },
];

const INTEREST_TO_EXCURSION: Record<string, string[]> = {
  "ancient-history": ["best-of-cyprus", "half-day-kourion-tour", "kourion-kolossi-aphrodite-rock"],
  mythology: ["best-of-cyprus", "kourion-kolossi-aphrodite-rock", "private-cyprus-tour"],
  castles: ["castles-crusaders-tour", "best-of-cyprus", "wine-villages-commandaria-tour"],
  wine: ["wine-villages-commandaria-tour", "ultimate-cyprus-experience", "troodos-mountains-tour"],
  mountains: ["troodos-mountains-tour", "wine-villages-commandaria-tour", "private-cyprus-tour"],
  photography: ["private-cyprus-tour", "best-of-cyprus", "ultimate-cyprus-experience"],
  food: ["wine-villages-commandaria-tour", "limassol-city-highlights", "ultimate-cyprus-experience"],
  city: ["limassol-city-highlights", "half-day-kourion-tour", "private-cyprus-tour"],
};

const ITINERARY_THEMES: Record<
  string,
  { headline: string; slugs: string[]; summary: string }
> = {
  "editors-choice": {
    headline: "Editor's Choice — Kourion • Kolossi • Aphrodite's Rock",
    slugs: ["best-of-cyprus", "kourion-kolossi-aphrodite-rock", "half-day-kourion-tour"],
    summary: "The essential Cyprus trio — ancient theatre, Crusader keep and the Island of Aphrodite from Limassol New Port.",
  },
  "best-historic": {
    headline: "Ancient Cyprus",
    slugs: ["best-of-cyprus", "half-day-kourion-tour", "castles-crusaders-tour"],
    summary: "Kourion mosaics, theatre cliffs and Crusader stone without rushing.",
  },
  mythology: {
    headline: "Island of Aphrodite",
    slugs: ["best-of-cyprus", "kourion-kolossi-aphrodite-rock", "private-cyprus-tour"],
    summary: "Mythic coastline and ancient sites — Petra tou Romiou with Kourion context.",
  },
  mountains: {
    headline: "Troodos Mountains",
    slugs: ["troodos-mountains-tour", "wine-villages-commandaria-tour", "private-cyprus-tour"],
    summary: "Pine forests, stone villages and cooler air inland from Limassol.",
  },
  "best-food": {
    headline: "Wine & Cypriot Flavours",
    slugs: ["wine-villages-commandaria-tour", "ultimate-cyprus-experience", "limassol-city-highlights"],
    summary: "Commandaria tastings, halloumi and village tables fitted to your port hours.",
  },
  "best-city": {
    headline: "Limassol City Day",
    slugs: ["limassol-city-highlights", "half-day-kourion-tour", "private-cyprus-tour"],
    summary: "Marina, medieval castle and old town — when you stay closer to port.",
  },
  "best-families": {
    headline: "Family Day",
    slugs: ["family-cyprus-tour", "best-of-cyprus", "private-cyprus-tour"],
    summary: "Paced ruins, mythology stories and flexible returns for children.",
  },
  "best-photography": {
    headline: "Photography Focus",
    slugs: ["private-cyprus-tour", "best-of-cyprus", "ultimate-cyprus-experience"],
    summary: "Theatre cliffs, sea stacks and village lanes at your pace.",
  },
  "best-luxury": {
    headline: "Ultimate Cyprus Experience",
    slugs: ["ultimate-cyprus-experience", "private-cyprus-tour", "best-of-cyprus"],
    summary: "Premium exclusive day — max 8 guests, tasting, lunch and return guarantee.",
  },
};

function excursionLink(slug: string, why: string): PlannerLink | null {
  const e = excursions.find((x) => x.slug === slug);
  if (!e) return null;
  return { label: e.title, href: `/shore-excursions/${slug}`, why };
}

function usableHours(input: PlannerInput): number {
  if (input.arrivalTime && input.departureTime) {
    const [aH, aM] = input.arrivalTime.split(":").map(Number);
    const [dH, dM] = input.departureTime.split(":").map(Number);
    const arrivalMins = aH * 60 + aM;
    const departMins = dH * 60 + dM;
    const raw = (departMins - arrivalMins) / 60;
    return Math.max(0, raw - 1.5);
  }
  const map = { short: 5, standard: 7.5, long: 10 };
  return map[input.timeframe];
}

function pickTheme(input: PlannerInput): keyof typeof ITINERARY_THEMES {
  const { interests, children, style, mobility, timeframe, budget } = input;
  const active = interests.length ? interests : ["ancient-history"];

  if (budget === "premium") return "best-luxury";
  if (children > 0) return "best-families";
  if (active.includes("city") && !active.includes("ancient-history")) return "best-city";
  if (active.includes("mythology")) return "mythology";
  if (active.includes("mountains")) return "mountains";
  if (active.includes("wine") || active.includes("food")) return "best-food";
  if (active.includes("photography")) return "best-photography";
  if (active.includes("castles")) return "best-historic";
  if (active.includes("ancient-history")) return "best-historic";
  if (timeframe === "short" || usableHours(input) < 6) return "best-historic";
  if (mobility === "limited") return "editors-choice";
  return "editors-choice";
}

export function generateLimassolPlan(input: PlannerInput): PlannerResult {
  const { timeframe, arrivalTime, departureTime, adults, children, interests, mobility, budget, style } = input;
  const party = adults + children;
  const hasKids = children > 0;
  const hours = usableHours(input);

  const themeKey = pickTheme(input);
  const theme = ITINERARY_THEMES[themeKey];

  const excSlugs: string[] = [];
  const pushSlug = (s: string) => {
    if (s && !excSlugs.includes(s)) excSlugs.push(s);
  };

  for (const s of theme.slugs) pushSlug(s);

  const activeInterests = interests.length ? interests : ["ancient-history"];
  for (const interest of activeInterests) {
    for (const s of INTEREST_TO_EXCURSION[interest] ?? []) pushSlug(s);
  }
  if (hasKids) pushSlug("family-cyprus-tour");
  if (mobility === "limited") pushSlug("private-cyprus-tour");
  if (style === "diy") pushSlug("limassol-city-highlights");
  if (budget === "premium") pushSlug("ultimate-cyprus-experience");
  if (timeframe === "short" || hours < 6) pushSlug("half-day-kourion-tour");

  const reasonMap: Record<string, string> = {
    "best-of-cyprus": "Editor's Choice — Kourion, Kolossi and Aphrodite's Rock on one timed day.",
    "kourion-kolossi-aphrodite-rock": "Classic coastal trio with guide and coach from New Port.",
    "troodos-mountains-tour": "Mountain villages and pine-forest scenery on a long call.",
    "wine-villages-commandaria-tour": "Commandaria tastings in foothill wine villages.",
    "castles-crusaders-tour": "Kolossi and Limassol castles — Crusader Cyprus focus.",
    "private-cyprus-tour": mobility === "limited" ? "Private vehicle — essential for easy access and pacing." : "Flexible island routing for your group.",
    "family-cyprus-tour": "Shade breaks and shorter routes for children.",
    "ultimate-cyprus-experience": "Premium exclusive flagship — tasting, lunch and return guarantee.",
    "half-day-kourion-tour": "Essential ruins when port hours are tight.",
    "limassol-city-highlights": "Marina and old town when you stay closer to port.",
  };

  const excursionLinks = excSlugs
    .slice(0, 5)
    .map((s) => excursionLink(s, reasonMap[s] ?? "A strong match for your Limassol port day."))
    .filter((x): x is PlannerLink => x !== null);

  const transfers: PlannerLink[] = [
    {
      label: "Limassol Cruise Port Guide",
      href: "/cruise-port-guide",
      why: "New Port layout, taxi prices and marina access.",
    },
  ];
  if (party >= 3 || hasKids || mobility === "limited" || budget === "premium") {
    transfers.push({
      label: "Private Cyprus Tour",
      href: "/shore-excursions/private-cyprus-tour",
      why: "Strongest return confidence when highway traffic builds.",
    });
  }

  const logistics: PlannerLink[] = [
    { label: "Ship Schedules", href: "/ship-schedules/limassol", why: "See how many ships share your port day." },
    {
      label: "First-Time Limassol Guide",
      href: "/guides/limassol-for-first-time-visitors",
      why: "Choose coast vs mountains when hours are tight.",
    },
    {
      label: "Can You Explore Independently?",
      href: "/compare/can-you-explore-limassol-independently",
      why: "When DIY taxis beat organised tours.",
    },
  ];

  const topExc = excursionLinks[0]?.label ?? theme.headline;
  const dayPlan: { time: string; text: string }[] = [];

  const arriveLabel = arrivalTime ?? (timeframe === "short" ? "08:00" : timeframe === "long" ? "07:00" : "07:30");
  const departLabel = departureTime ?? (timeframe === "short" ? "14:00" : timeframe === "long" ? "18:00" : "17:00");

  dayPlan.push({
    time: "On arrival",
    text: `Disembark at Limassol New Port (${arriveLabel}). Meet your excursion at the passenger terminal, or taxi 10–15 minutes to the marina and old town for an independent start.`,
  });

  if (themeKey === "mythology") {
    dayPlan.push({ time: "Morning", text: `Coach west — ${topExc}. Kourion theatre and mosaics first.` });
    dayPlan.push({ time: "Midday", text: "Kolossi Castle — Crusader keep — then continue to Aphrodite's Rock." });
    dayPlan.push({ time: "Afternoon", text: "Petra tou Romiou photos and return coach to Limassol New Port." });
  } else if (themeKey === "mountains") {
    dayPlan.push({ time: "Morning", text: "Drive inland to Troodos — village square and forest viewpoints." });
    dayPlan.push({ time: "Midday", text: "Café or Commandaria tasting in a mountain or foothill village." });
    dayPlan.push({ time: "Afternoon", text: "Return to port with a generous 60–90 minute buffer." });
  } else if (themeKey === "best-city") {
    dayPlan.push({ time: "Morning", text: "Taxi to marina and Limassol medieval castle — old-town lanes." });
    dayPlan.push({ time: "Midday", text: "Cypriot meze lunch near the waterfront." });
    dayPlan.push({ time: "Afternoon", text: "Promenade coffee before return to New Port — or optional half-day Kourion if booked." });
  } else if (themeKey === "best-food") {
    dayPlan.push({ time: "Morning", text: "Foothill wine villages — Commandaria cellar tasting." });
    dayPlan.push({ time: "Midday", text: "Village lunch with halloumi and local salads." });
    dayPlan.push({ time: "Afternoon", text: "Optional Kolossi context stop, then return to New Port." });
  } else if (themeKey === "best-luxury") {
    dayPlan.push({ time: "Morning", text: "Ultimate Cyprus Experience — Kourion and Kolossi at a relaxed private pace." });
    dayPlan.push({ time: "Midday", text: "Mountain village pause, Commandaria tasting and local lunch." });
    dayPlan.push({ time: "Afternoon", text: "Scenic coastal drive and return-to-ship guarantee timing." });
  } else if (hasKids) {
    dayPlan.push({ time: "Morning", text: "Early family Cyprus tour — shorter Kourion route with shade breaks." });
    dayPlan.push({ time: "Midday", text: "Mythology stop or return toward Limassol for lunch." });
    dayPlan.push({ time: "Afternoon", text: "Marina ice cream or early ship return — avoid peak heat." });
  } else {
    dayPlan.push({
      time: "Morning",
      text: `Coastal Cyprus anchor first: ${topExc}. Early starts beat heat at Kourion.`,
    });
    dayPlan.push({ time: "Midday", text: "Kolossi Castle and continue west toward Aphrodite's Rock." });
    dayPlan.push({ time: "Afternoon", text: "Return coach — marina coffee only if departure is 18:00 or later." });
  }

  dayPlan.push({
    time: "Return buffer",
    text: `Be back at Limassol New Port 60–90 minutes before all-aboard (${departLabel} sailing). Coastal and Troodos traffic can add time in peak season.`,
  });

  const interestLabels = activeInterests
    .map((i) => INTEREST_OPTIONS.find((o) => o.id === i)?.label ?? i)
    .join(", ")
    .toLowerCase();

  return {
    headline: theme.headline,
    summary: `${theme.summary} A ${timeframe} Limassol port day (~${hours.toFixed(1)} usable hours) for ${party} guest${party === 1 ? "" : "s"} interested in ${interestLabels}.`,
    excursions: excursionLinks,
    transfers,
    stay: [],
    logistics,
    dayPlan,
  };
}
