import type { FAQ, VisitorType, ExperienceCard } from "./types";

export const visitorTypes: VisitorType[] = [
  {
    id: "port-day",
    label: "I'm visiting Limassol for the day on a cruise",
    shortLabel: "Port day",
    description: "You're calling at Limassol for the day. Find shore excursions across Cyprus, planning guides and a realistic port-day itinerary from Limassol New Port.",
    href: "/shore-excursions",
    cta: "Plan my port day",
  },
  {
    id: "first-time",
    label: "It's my first time in Limassol",
    shortLabel: "First visit",
    description: "Kourion or Troodos? Marina or Aphrodite's Rock? Our first-timer guides help you choose confidently.",
    href: "/guides/limassol-for-first-time-visitors",
    cta: "First-timer guide",
  },
  {
    id: "independent",
    label: "I prefer to explore independently",
    shortLabel: "Independent",
    description: "Taxi to the marina and old town, DIY Kourion with discipline — when independent beats a ship tour.",
    href: "/guides/independent-limassol-guide",
    cta: "Independent guide",
  },
  {
    id: "planner",
    label: "I want a personalised itinerary",
    shortLabel: "Custom plan",
    description: "Tell us your hours ashore, interests and budget — get a tailored Limassol plan with return-to-ship timing.",
    href: "/cruise-planner",
    cta: "Use the planner",
  },
];

export interface HomeSection {
  slug: string;
  number: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}

export const experienceCards: ExperienceCard[] = [
  {
    slug: "ancient-history",
    title: "Ancient History",
    description: "Kourion's cliff-top theatre and mosaics — Greco-Roman Cyprus 20 minutes from your ship.",
    href: "/guides/kourion-guide",
    cta: "Explore Kourion",
    imageKey: "history",
  },
  {
    slug: "coastal-cyprus",
    title: "Coastal Cyprus",
    description: "Aphrodite's Rock and the mythic south coast — where the goddess rose from the foam.",
    href: "/guides/aphrodites-rock-guide",
    cta: "Coastal Cyprus",
    imageKey: "coast",
  },
  {
    slug: "wine-villages",
    title: "Wine & Villages",
    description: "Commandaria country — historic sweet wine, cellar tastings and foothill village squares.",
    href: "/guides/commandaria-wine-guide",
    cta: "Wine villages",
    imageKey: "wine",
  },
  {
    slug: "troodos-mountains",
    title: "Troodos Mountains",
    description: "Pine forests, stone villages and cooler air — Cyprus's mountain heart inland from Limassol.",
    href: "/guides/troodos-mountains-guide",
    cta: "Explore Troodos",
    imageKey: "mountains",
  },
  {
    slug: "castles-crusaders",
    title: "Castles & Crusaders",
    description: "Kolossi Castle, Knights of St John and Lionheart-era stories written in stone.",
    href: "/guides/kolossi-castle-guide",
    cta: "Crusader castles",
    imageKey: "castles",
  },
  {
    slug: "private-island-tours",
    title: "Private Island Tours",
    description: "Private vehicles and custom Cyprus routing — coast, mountains or wine at your pace.",
    href: "/shore-excursions/private-cyprus-tour",
    cta: "Go private",
    imageKey: "private",
  },
];

export const coreSections: HomeSection[] = [
  { slug: "shore-excursions", number: "01", title: "Shore Excursions", description: "Kourion, Aphrodite's Rock, Troodos, wine villages and private island tours — cruise-timed from Limassol New Port.", href: "/shore-excursions", cta: "Browse excursions" },
  { slug: "guides", number: "02", title: "Limassol Planning Guides", description: "Authority guides for Kourion, mythology, Commandaria, Crusaders and every type of passenger.", href: "/guides", cta: "Read guides" },
  { slug: "cruise-port-guide", number: "03", title: "Limassol Cruise Port Guide", description: "New Port terminal, taxis to marina and old town, and practical arrival advice.", href: "/cruise-port-guide", cta: "Port guide" },
  { slug: "cruise-planner", number: "04", title: "Limassol Cruise Planner", description: "Answer a few questions — get a tailored Cyprus itinerary with return-to-ship confidence.", href: "/cruise-planner", cta: "Start planning" },
  { slug: "compare", number: "05", title: "Compare Options", description: "Kourion or Troodos, private vs coach, Aphrodite's Rock worth it — honest comparisons.", href: "/compare/best-limassol-shore-excursions", cta: "Compare options" },
  { slug: "ship-schedules", number: "06", title: "Cruise Ship Schedules", description: "See which ships call at Limassol and plan around published arrival and departure times.", href: "/ship-schedules/limassol", cta: "View schedules" },
  { slug: "one-day", number: "07", title: "One Day in Cyprus", description: "Hour-by-hour sample itineraries from gangway to all-aboard.", href: "/guides/one-day-in-cyprus", cta: "One-day guide" },
  { slug: "faq", number: "08", title: "FAQ", description: "Limassol cruise port questions answered — timing, taxis, Kourion and return buffers.", href: "/faq", cta: "Read FAQs" },
];

export function getHomepageFaqs(): FAQ[] {
  return [
    {
      question: "How far is Kourion from the Limassol cruise port?",
      answer: "Roughly 15–20 km west — typically 20–25 minutes by coach or taxi from Limassol New Port.",
    },
    {
      question: "Is Limassol town worth visiting without leaving for island sights?",
      answer: "The marina and old town are pleasant for cafés and the medieval castle, but first-timers should prioritise Kourion and the Aphrodite coast — Limassol is the Gateway to Cyprus.",
    },
    {
      question: "Should I book a shore excursion or explore independently?",
      answer: "Independent marina time is easy by taxi. Multi-stop island days (Kourion, Kolossi, Aphrodite's Rock) favour organised or private tours for timing — see our comparison guide.",
    },
    {
      question: "What is the best Limassol excursion for first-timers?",
      answer: "Best of Cyprus — Kourion, Kolossi and Aphrodite's Rock — on 8+ hour calls. Half-day Kourion on shorter calls. See our first-timer guide.",
    },
    {
      question: "Where do cruise ships dock in Limassol?",
      answer: "At Limassol New Port / passenger terminal. Marina and old town are about 10–15 minutes by taxi; Kourion is 20–25 minutes west.",
    },
  ];
}
