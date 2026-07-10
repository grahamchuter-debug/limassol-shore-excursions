export interface SiteImage {
  src: string;
  alt: string;
  base: string;
}

const B = "/images";

function img(base: string, alt: string): SiteImage {
  return { base, src: `${B}/${base}.jpg`, alt };
}

export const siteImages = {
  hero: img("hero-home", "Aphrodite's Rock (Petra tou Romiou) on the dramatic Cyprus coast"),
  ogDefault: img("og-default", "Ancient amphitheatre at Kourion overlooking the Mediterranean"),
  logo: {
    base: "logo-mark",
    src: `${B}/logo-mark.svg`,
    alt: "Limassol Shore Excursions",
  },
  port: img("cruise-port", "Limassol sea port and harbour on the Cyprus coast"),
} as const;

export const subjectImages: Record<string, SiteImage> = {
  history: img("history", "Ancient ruins at Kourion on the Cyprus coast"),
  coast: img("coast", "Mediterranean coastline of Cyprus"),
  wine: img("wine", "Cyprus vineyard in the Commandaria wine region"),
  mountains: img("mountains", "Troodos Mountains landscape in Cyprus"),
  castles: img("castles", "Medieval Kolossi Castle near Limassol"),
  private: img("private", "Scenic Cyprus coastal road for a private tour"),
  kourion: img("kourion", "Kourion ancient site and amphitheatre"),
  aphrodite: img("aphrodite", "Aphrodite's Rock — Petra tou Romiou"),
  kolossi: img("kolossi", "Kolossi Castle near Limassol"),
  troodos: img("troodos", "Troodos Mountains villages and forested slopes"),
  marina: img("marina", "Limassol Marina waterfront"),
  "old-town": img("old-town", "Limassol medieval castle and old town"),
  food: img("food", "Grilled halloumi and Cypriot meze"),
  village: img("village", "Traditional Cypriot mountain village of Omodos"),
  compare: img("compare", "Dramatic Cyprus coastal scenery for comparisons"),
  family: img("family", "Family-friendly Lady's Mile beach near Limassol"),
  luxury: img("luxury", "House of Dionysus mosaics — premium Cyprus experience"),
  highlights: img("highlights", "Iconic Aphrodite's Rock on the Cyprus coast"),
  photography: img("photography", "Photogenic Aphrodite's Rock landmark"),
  beach: img("beach", "Sandy Cyprus Mediterranean beach"),
  port: img("cruise-port", "Limassol cruise and commercial port"),
  city: img("marina", "Limassol Marina and city waterfront"),
  nature: img("mountains", "Troodos mountain forests and valleys"),
  culture: img("old-town", "Limassol old town and castle quarter"),
  medieval: img("castles", "Crusader-era castle architecture in Cyprus"),
};

function pick(key: string): SiteImage {
  return subjectImages[key] ?? siteImages.ogDefault;
}

const excursionImageKeys: Record<string, string> = {
  "best-of-cyprus": "kourion",
  "kourion-kolossi-aphrodite-rock": "aphrodite",
  "troodos-mountains-tour": "troodos",
  "wine-villages-commandaria-tour": "wine",
  "castles-crusaders-tour": "castles",
  "private-cyprus-tour": "private",
  "ultimate-cyprus-experience": "luxury",
  "limassol-city-highlights": "marina",
  "half-day-kourion-tour": "kourion",
  "family-cyprus-tour": "family",
};

export function getExcursionImage(slug: string): SiteImage {
  return pick(excursionImageKeys[slug] ?? "highlights");
}

export const excursionsHubImage = pick("highlights");

const highlightImageKeys: Record<string, string> = {
  "kourion-guide": "kourion",
  "aphrodites-rock-guide": "aphrodite",
  "kolossi-castle-guide": "kolossi",
  "troodos-mountains-guide": "troodos",
  "commandaria-wine-guide": "wine",
  "ancient-cyprus-guide": "history",
  "greek-mythology-cyprus-guide": "aphrodite",
  "richard-the-lionheart-cyprus": "castles",
  "knights-of-st-john-cyprus": "kolossi",
  "cypriot-food-guide": "food",
  "halloumi-guide": "food",
  "mountain-villages-cyprus": "village",
  "mediterranean-culture-cyprus": "coast",
  "limassol-marina-old-town": "marina",
};

export function getHighlightImage(slug: string): SiteImage {
  return pick(highlightImageKeys[slug] ?? "highlights");
}

const experienceImageKeys: Record<string, string> = {
  "limassol-for-first-time-visitors": "highlights",
  "independent-limassol-guide": "port",
  "one-day-in-cyprus": "kourion",
  "limassol-for-families": "family",
  "cyprus-cruise-guide": "kourion",
  "private-vs-group-limassol": "private",
};

export function getExperienceImage(slug: string): SiteImage {
  return pick(experienceImageKeys[slug] ?? "highlights");
}

const comparisonImageKeys: Record<string, string> = {
  "best-limassol-shore-excursions": "highlights",
  "can-you-explore-limassol-independently": "marina",
  "kourion-or-troodos-mountains": "compare",
  "is-aphrodites-rock-worth-visiting": "aphrodite",
  "best-excursion-first-time-visitors": "kourion",
  "one-day-in-cyprus": "coast",
  "private-tour-vs-coach-tour": "private",
};

export function getComparisonImage(slug: string): SiteImage {
  return pick(comparisonImageKeys[slug] ?? "compare");
}

export function getGuideImage(imageKey: string): SiteImage {
  return pick(imageKey);
}

export function getHotelImage(_slug: string): SiteImage {
  return pick("marina");
}

export function getTransferImage(_slug: string): SiteImage {
  return pick("port");
}
