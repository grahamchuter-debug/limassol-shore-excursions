import type { GuidePage } from "./types";

export const cruisePlanningPages: GuidePage[] = [
  {
    slug: "mediterranean-cruise-planner",
    title: "Mediterranean Cruise Planner",
    seoTitle: "Mediterranean Cruise Planner — Port-by-Port Shore Excursion Guides",
    metaDescription: "Plan your Mediterranean cruise holistically — Limassol, Athens, Rhodes, Santorini and Eastern Med authority guides linked for multi-port itineraries.",
    tagline: "One itinerary, many ports — link to the right guide at every stop.",
    overview: "Mediterranean cruises string together markedly different ports — Cyprus from Limassol, Acropolis from Piraeus, caldera from Santorini. Our network links authoritative port guides so you plan each day correctly.",
    body: ["Limassol sits on Eastern Mediterranean itineraries as the Gateway to Cyprus — the Island of Aphrodite. Ships often pair Cyprus with Rhodes, Santorini, Athens and other Aegean or Levantine ports. Plan each port day using dedicated authority guides.", "Use Limassol for Kourion, Aphrodite's Rock and Troodos planning; Athens for Acropolis and Delphi; Rhodes for Old Town and Lindos. Match excursion booking to each port's geography.", "Book independent excursions per port where timing favours it — Cyprus island loops need organised transport; some Greek island Old Towns are walkable."],
    highlights: ["Port-specific authority guides", "Linked Eastern Med neighbours", "Realistic per-port timing"],
    tips: ["Plan each port separately", "Book early for peak July slots", "Keep 60–90 min buffers everywhere"],
    faqs: [{ question: "Where is the main Med planner?", answer: "https://mediterraneancruiseplanner.com — hub for multi-port itinerary tools." }],
    relatedSlugs: ["athens-shore-excursions", "rhodes-shore-excursions", "santorini-shore-excursions"],
    imageKey: "city",
    hubPath: "/plan-your-cruise-holiday",
  },
  {
    slug: "athens-shore-excursions",
    title: "Athens Cruise Excursions — Greek Mainland",
    seoTitle: "Athens Cruise Excursions — Cruise Port Guide (External)",
    metaDescription: "Planning Athens on the same cruise as Limassol? Authority guide for Piraeus port, Acropolis, Delphi and Cape Sounion at athenscruiseexcursions.com.",
    tagline: "Cyprus one day, Acropolis the next — plan both correctly.",
    overview: "Athens and Limassol often appear on Eastern Mediterranean itineraries — but they demand different planning. Piraeus is 10 km from the Acropolis; Limassol opens a whole island.",
    body: ["Limassol sits on Eastern Mediterranean itineraries as the Gateway to Cyprus — the Island of Aphrodite. Ships often pair Cyprus with Rhodes, Santorini, Athens and other Aegean or Levantine ports. Plan each port day using dedicated authority guides.", "Athens highlights: Acropolis and Parthenon, Acropolis Museum, Plaka district and Delphi day trips. Allow 30–45 minutes transfer from Piraeus to central Athens.", "Full authority site: https://athenscruiseexcursions.com — shore excursions, comparisons, ship schedules and cruise planner for Piraeus port days."],
    highlights: ["Piraeus port transfers", "Acropolis and museum", "Delphi and Cape Sounion options"],
    tips: ["Do not assume Limassol timing fits Athens", "Pre-book Acropolis tickets in peak season", "Allow longer mainland transfers"],
    faqs: [{ question: "Where can I plan other ports?", answer: "See our Mediterranean cruise planning hub for Athens, Rhodes, Santorini and multi-port itineraries." }],
    recommendations: [
      { category: "editors-choice", title: "Athens Cruise Excursions", description: "Full Athens cruise planning authority.", href: "https://athenscruiseexcursions.com" },
      { category: "best-historic", title: "Acropolis Guide", description: "Parthenon from Piraeus.", href: "https://athenscruiseexcursions.com" }
    ],
    relatedSlugs: ["rhodes-shore-excursions", "santorini-shore-excursions", "mediterranean-cruise-planner"],
    imageKey: "history",
    hubPath: "/plan-your-cruise-holiday",
  },
  {
    slug: "santorini-shore-excursions",
    title: "Santorini Shore Excursions — Cyclades",
    seoTitle: "Santorini Shore Excursions — Cruise Port Guide (External)",
    metaDescription: "Calling at Santorini on your Mediterranean cruise? Authority guide for Oia, Fira, caldera views and tender operations at santorinishoreexcursion.com.",
    tagline: "Caldera sunsets and tender logistics — Santorini needs its own plan.",
    overview: "Santorini pairs dramatic caldera views with tender operations — utterly different geography from Limassol's Cyprus coach days.",
    body: ["Limassol sits on Eastern Mediterranean itineraries as the Gateway to Cyprus — the Island of Aphrodite. Ships often pair Cyprus with Rhodes, Santorini, Athens and other Aegean or Levantine ports. Plan each port day using dedicated authority guides.", "Santorini ships often tender — add 20–30 minutes each way. Highlights: Oia, Fira, Akrotiri and wine. Limassol the next day needs Kourion energy, not sunset chasing.", "Full authority site: https://santorinishoreexcursion.com — excursions, comparisons and port guides for Cyclades cruise days."],
    highlights: ["Tender operations common", "Oia and Fira villages", "Akrotiri Minoan ruins"],
    tips: ["Allow tender time in planning", "Limassol next day is Cyprus-focused", "Book wine tours early"],
    faqs: [{ question: "Where can I plan other ports?", answer: "See our Mediterranean cruise planning hub for Athens, Rhodes, Santorini and multi-port itineraries." }],
    recommendations: [
      { category: "editors-choice", title: "Santorini Shore Excursions", description: "Full Santorini cruise planning authority.", href: "https://santorinishoreexcursion.com" },
      { category: "best-view", title: "Oia Caldera Guide", description: "Sunset viewpoints from Athinios.", href: "https://santorinishoreexcursion.com" }
    ],
    relatedSlugs: ["rhodes-shore-excursions", "athens-shore-excursions", "mediterranean-cruise-planner"],
    imageKey: "coast",
    hubPath: "/plan-your-cruise-holiday",
  },
  {
    slug: "rhodes-shore-excursions",
    title: "Rhodes Shore Excursions — Dodecanese",
    seoTitle: "Rhodes Shore Excursions — Cruise Port Guide (External)",
    metaDescription: "Planning Rhodes on the same cruise as Limassol? Authority guide for Medieval Old Town, Lindos and Acropolis at rhodesshoreexcursion.com.",
    tagline: "Medieval Rhodes and ancient Cyprus — consecutive historic days.",
    overview: "Rhodes and Limassol often share Eastern Mediterranean loops. Rhodes Old Town is walkable from the commercial port; Limassol needs coaches for Kourion — different transfer realities. Hospitaller history links Kolossi and Rhodes.",
    body: ["Limassol sits on Eastern Mediterranean itineraries as the Gateway to Cyprus — the Island of Aphrodite. Ships often pair Cyprus with Rhodes, Santorini, Athens and other Aegean or Levantine ports. Plan each port day using dedicated authority guides.", "Rhodes highlights: Medieval Old Town, Palace of the Grand Master, Lindos Acropolis. Limassol: Kourion, Kolossi and Aphrodite's Rock. Pace yourself across consecutive walking days.", "Full authority site: https://rhodesshoreexcursion.com — excursions, comparisons and port guides for Rhodes cruise days."],
    highlights: ["Walkable Medieval Old Town", "Lindos Acropolis day trips", "Hospitaller link to Kolossi"],
    tips: ["Rhodes port walkable — Limassol island sights are not", "Vary active days across the week", "Book Lindos coaches early"],
    faqs: [{ question: "Where can I plan other ports?", answer: "See our Mediterranean cruise planning hub for Athens, Rhodes, Santorini and multi-port itineraries." }],
    recommendations: [
      { category: "editors-choice", title: "Rhodes Shore Excursions", description: "Full Rhodes cruise planning authority.", href: "https://rhodesshoreexcursion.com" },
      { category: "best-historic", title: "Rhodes Old Town Guide", description: "Medieval streets from cruise port.", href: "https://rhodesshoreexcursion.com" }
    ],
    relatedSlugs: ["santorini-shore-excursions", "athens-shore-excursions", "mediterranean-cruise-planner"],
    imageKey: "medieval",
    hubPath: "/plan-your-cruise-holiday",
  },
  {
    slug: "heraklion-shore-excursions",
    title: "Heraklion Shore Excursions — Crete",
    seoTitle: "Heraklion Shore Excursions — Cruise Port Guide (External)",
    metaDescription: "Calling at Heraklion on your Mediterranean cruise? Authority planning for Knossos and Crete shore days — complementary to Limassol's Cyprus call.",
    tagline: "Minoan Crete and Aphrodite's Cyprus — two island chapters.",
    overview: "Heraklion and Limassol can appear on wider Eastern Med loops. Crete centres on Knossos and Heraklion museum; Cyprus centres on Kourion, mythology coast and Troodos.",
    body: ["Limassol sits on Eastern Mediterranean itineraries as the Gateway to Cyprus — the Island of Aphrodite. Ships often pair Cyprus with Rhodes, Santorini, Athens and other Aegean or Levantine ports. Plan each port day using dedicated authority guides.", "Do not treat island ports as interchangeable. Knossos needs its own timing rules; Limassol needs coastal vs mountain choices. Plan each island on its own terms.", "Use our Mediterranean planner hub for multi-port sequencing when Crete and Cyprus share a sailing."],
    highlights: ["Knossos vs Kourion — different eras", "Two island cultures", "Separate booking per port"],
    tips: ["Never copy-paste excursion timing between islands", "Book Knossos and Kourion independently", "Watch consecutive heavy walking days"],
    faqs: [{ question: "Where can I plan other ports?", answer: "See our Mediterranean cruise planning hub for Athens, Rhodes, Santorini and multi-port itineraries." }],
    recommendations: [
      { category: "editors-choice", title: "Mediterranean Cruise Planner", description: "Multi-port sequencing tools.", href: "https://mediterraneancruiseplanner.com" }
    ],
    relatedSlugs: ["mediterranean-cruise-planner", "athens-shore-excursions", "rhodes-shore-excursions"],
    imageKey: "history",
    hubPath: "/plan-your-cruise-holiday",
  },
  {
    slug: "haifa-shore-excursions",
    title: "Haifa Shore Excursions — Eastern Med Neighbour",
    seoTitle: "Haifa & Eastern Mediterranean — Context for Limassol Cruise Itineraries",
    metaDescription: "Some Eastern Med itineraries pair Limassol with Levantine ports. Plan Cyprus thoroughly here — the next call does not replace Kourion or Aphrodite.",
    tagline: "Cyprus first — then the next Eastern Med chapter.",
    overview: "Wider Eastern Med itineraries may include Levantine calls alongside Limassol. Each port has distinct visa, timing and sightseeing realities — Cyprus remains its own island day.",
    body: ["Limassol sits on Eastern Mediterranean itineraries as the Gateway to Cyprus — the Island of Aphrodite. Ships often pair Cyprus with Rhodes, Santorini, Athens and other Aegean or Levantine ports. Plan each port day using dedicated authority guides.", "Use your Limassol call for Kourion, Kolossi, Aphrodite's Rock or Troodos. Do not save 'the ancient site' for a later port if Cyprus is your best window.", "Confirm visa and security guidance with your cruise line for any Levantine calls — planning rules differ from EU Cyprus."],
    highlights: ["Limassol for Cyprus highlights", "Separate planning per country", "Cruise-line visa guidance essential"],
    tips: ["Prioritise Cyprus archaeology at Limassol", "Read cruise-line advisories for later ports", "Keep buffers sacred everywhere"],
    faqs: [{ question: "Where can I plan other ports?", answer: "See our Mediterranean cruise planning hub for Athens, Rhodes, Santorini and multi-port itineraries." }],
    recommendations: [
      { category: "editors-choice", title: "Best of Cyprus", description: "Make the Limassol call count.", href: "/shore-excursions/best-of-cyprus" },
      { category: "best-historic", title: "Cyprus Cruise Guide", description: "Full Limassol port-day planning.", href: "/guides/cyprus-cruise-guide" }
    ],
    relatedSlugs: ["mediterranean-cruise-planner", "cyprus-cruise-guide", "best-of-cyprus"],
    imageKey: "city",
    hubPath: "/plan-your-cruise-holiday",
  }
];

export function getCruisePlanningPageBySlug(slug: string): GuidePage | undefined {
  return cruisePlanningPages.find((p) => p.slug === slug);
}

export function getAllCruisePlanningSlugs(): string[] {
  return cruisePlanningPages.map((p) => p.slug);
}

export const mediterraneanLinks = [
  {
    title: "Mediterranean Cruise Planner",
    href: "https://mediterraneancruiseplanner.com",
    description: "Multi-port itinerary tools for Eastern Mediterranean and Greek Isles cruises.",
  },
  {
    title: "Athens Cruise Excursions",
    href: "https://athenscruiseexcursions.com",
    description: "Piraeus port — Acropolis, museum and Delphi planning from Greece's mainland gateway.",
  },
  {
    title: "Santorini Shore Excursions",
    href: "https://santorinishoreexcursion.com",
    description: "Caldera villages, Oia sunsets and tender logistics on Cyclades cruise days.",
  },
  {
    title: "Rhodes Shore Excursions",
    href: "https://rhodesshoreexcursion.com",
    description: "Medieval Old Town and Lindos — Hospitaller history that links to Kolossi.",
  },
];
