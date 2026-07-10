import Link from "next/link";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { subjectImages } from "@/lib/images";

const CATEGORIES = [
  {
    slug: "history",
    title: "History",
    description: "Kourion amphitheatre, mosaics and Greco-Roman Cyprus — cliff-top archaeology 20 minutes from your ship.",
    href: "/guides/kourion-guide",
    imageKey: "history",
    emoji: "🏛",
  },
  {
    slug: "mythology",
    title: "Mythology",
    description: "Aphrodite's Rock and the Island of Aphrodite — coastal legend on the south shore.",
    href: "/guides/aphrodites-rock-guide",
    imageKey: "aphrodite",
    emoji: "🌊",
  },
  {
    slug: "castles",
    title: "Castles & Crusaders",
    description: "Kolossi Castle, Knights of St John and Lionheart-era stories written in stone.",
    href: "/guides/kolossi-castle-guide",
    imageKey: "castles",
    emoji: "🏰",
  },
  {
    slug: "mountains",
    title: "Mountains",
    description: "Troodos pine forests, stone villages and cooler air inland from Limassol.",
    href: "/guides/troodos-mountains-guide",
    imageKey: "mountains",
    emoji: "⛰",
  },
  {
    slug: "wine",
    title: "Wine Villages",
    description: "Commandaria country — historic sweet wine, cellar tastings and foothill village squares.",
    href: "/guides/commandaria-wine-guide",
    imageKey: "wine",
    emoji: "🍷",
  },
  {
    slug: "private-tours",
    title: "Private Tours",
    description: "Custom Cyprus itineraries with your own guide — coast, mountains or wine at your pace.",
    href: "/shore-excursions/private-cyprus-tour",
    imageKey: "private",
    emoji: "🚙",
  },
  {
    slug: "families",
    title: "Families",
    description: "Paced Cyprus tours with shade stops, shorter walks and child-friendly guiding.",
    href: "/shore-excursions/family-cyprus-tour",
    imageKey: "family",
    emoji: "👨‍👩‍👧",
  },
  {
    slug: "luxury",
    title: "Luxury",
    description: "Premium exclusive days — max 8 guests, tasting, lunch and flexible island routing.",
    href: "/shore-excursions/ultimate-cyprus-experience",
    imageKey: "luxury",
    emoji: "✨",
  },
  {
    slug: "half-day",
    title: "Half-Day Options",
    description: "Focused Kourion highlights when your port window is limited but Cyprus is non-negotiable.",
    href: "/shore-excursions/half-day-kourion-tour",
    imageKey: "kourion",
    emoji: "⏱",
  },
];

export function ExcursionCategories() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <p className="section-eyebrow">Excursion categories</p>
        <h2 className="section-title mt-2">Find the right Cyprus experience</h2>
        <p className="section-subtitle">
          Richer editorial cards to help you choose — each links to the most relevant excursions and planning guides.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const image = subjectImages[cat.imageKey] ?? subjectImages["history"];
            return (
              <Link
                key={cat.slug}
                href={cat.href}
                className="card-editorial group flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ResponsiveImage
                    image={image}
                    role="card"
                    imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coastal-900/60 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute left-3 top-3 text-xl" aria-hidden="true">{cat.emoji}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-coastal-800">{cat.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{cat.description}</p>
                  <span className="mt-4 text-sm font-semibold text-maple-600">Explore →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
