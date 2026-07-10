import type { FAQ } from "./types";

export interface Terminal {
  name: string;
  quay: string;
  usedBy: string;
  cityAccess: string;
}

export interface PortGuideSection {
  heading: string;
  paragraphs: string[];
}

export const portGuideContent = {
  title: "Limassol Cruise Port Guide",
  subtitle: "Limassol New Port passenger terminal, taxis to marina and old town, Cyprus transfers and return-to-ship timing for cruise passengers.",
  terminals: [
    {
      name: "Limassol New Port — Passenger Terminal",
      quay: "Modern cruise passenger facilities at Limassol New Port",
      usedBy: "Most large ships on Eastern Mediterranean itineraries calling at Cyprus",
      cityAccess: "10–15 min taxi to marina and old town; excursion coaches meet at the terminal",
    },
    {
      name: "Limassol Marina & Old Town",
      quay: "Not a cruise berth — city waterfront and medieval quarter",
      usedBy: "Independent passengers taxiing from New Port",
      cityAccess: "Promenade, cafés, medieval castle and old-town lanes — best reached by taxi",
    },
    {
      name: "Shore excursion meeting points",
      quay: "Passenger terminal exit and designated coach zones",
      usedBy: "Licensed operators to Kourion, Kolossi, Aphrodite's Rock, Troodos and wine villages",
      cityAccess: "Door-to-door routing timed to all-aboard from Limassol New Port",
    },
  ] as Terminal[],
  sections: [
    {
      heading: "Where cruise ships dock in Limassol",
      paragraphs: [
        "Cruise ships dock at Limassol New Port / passenger terminal. The marina and medieval old town sit roughly 10–15 minutes away by taxi — pleasant, but not the whole reason ships call. Limassol is the Gateway to Cyprus: Kourion, Crusader castles, Aphrodite's Rock and Troodos all lie within a shore day's reach.",
        "Limassol appears on Eastern Mediterranean itineraries from spring through autumn, with heaviest traffic in summer. Multiple ships on the same day mean busier coaches and fuller paths at Kourion mid-morning.",
        "Think island discovery — mythology, archaeology, mountains and vineyards — not only a city shopping stop.",
      ],
    },
    {
      heading: "Getting from the port to town and island sights",
      paragraphs: [
        "Marina and old town: taxis from the passenger terminal typically take 10–15 minutes (€15–25 ballpark — confirm on the day). A long walk from New Port is not the pleasant waterfront stroll some European ports offer.",
        "Kourion: 20–25 minutes west by coach or taxi. Kolossi is a short inland hop on the same side of the city. Aphrodite's Rock (Petra tou Romiou): typically 40–50 minutes west along the coast. Troodos Mountains: allow 1–1.5 hours each way.",
        "Shore excursions meet at the terminal with licensed guides and return timing. Independent multi-stop days need pre-arranged taxis and strict buffers.",
      ],
    },
    {
      heading: "Facilities and practicalities",
      paragraphs: [
        "The passenger terminal offers basic facilities for embarking and disembarking guests. Currency is the euro. Cards are widely accepted in Limassol; carry some cash for small purchases and taxis if needed.",
        "Greek is the official language of the Republic of Cyprus; English is widely spoken in tourist areas. Summer heat is serious on exposed ruins — hat, sunscreen and water are essential at Kourion.",
        "Limassol is generally safe. Use licensed taxis, agree or meter fares clearly, and keep valuables close in busy marina crowds. Independent vs excursion: city DIY is easy; island combos favour organised timing.",
      ],
    },
    {
      heading: "Return-to-ship timing",
      paragraphs: [
        "Confirm all-aboard time — usually 30–60 minutes before departure. Keep a 60–90 minute buffer beyond expected travel time from Kourion, Aphrodite's Rock or Troodos.",
        "Coastal highway and inland mountain traffic can surprise afternoon planners. Independent passengers should be at New Port 90 minutes before all-aboard when coming from distant stops.",
        "Ship excursions carry delay guarantees; reputable independents track departure but will not wait if you miss the meeting point.",
      ],
    },
  ] as PortGuideSection[],
  faqs: [
    {
      question: "How far is Limassol marina from the cruise port?",
      answer: "About 10–15 minutes by taxi from Limassol New Port passenger terminal. Budget for a taxi rather than a long walk.",
    },
    {
      question: "Can I walk to Kourion from the cruise ship?",
      answer: "No — Kourion is roughly 20–25 minutes west by road. You need a coach, shore excursion or taxi.",
    },
    {
      question: "How far is Aphrodite's Rock from Limassol port?",
      answer: "Typically 40–50 minutes west along the coastal highway to Petra tou Romiou.",
    },
    {
      question: "How much time to return before all-aboard?",
      answer: "Allow driving time from your last stop plus a 60–90 minute buffer before all-aboard. Troodos needs the most generous margin.",
    },
  ] as FAQ[],
};

export const terminals = portGuideContent.terminals;
export const portGuideSections = portGuideContent.sections;
export const portGuideFaqs = portGuideContent.faqs;
