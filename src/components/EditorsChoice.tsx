import Link from "next/link";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { getExcursionImage } from "@/lib/images";

export function EditorsChoice() {
  const image = getExcursionImage("best-of-cyprus");

  return (
    <section className="section-padding section-signature-hero">
      <div className="container-wide relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="badge-editors-choice">
              <span aria-hidden="true">⭐</span> Editor&apos;s Choice
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Best of Cyprus
            </h2>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Not because it&apos;s the most expensive option — because it is the strongest all-round introduction to Cyprus from Limassol.
            </p>
            <ul className="mt-6 space-y-3 text-white/80">
              <li className="flex items-center gap-3"><span className="text-autumn-400">✓</span> Ancient theatre at cliff-top Kourion</li>
              <li className="flex items-center gap-3"><span className="text-autumn-400">✓</span> Crusader Kolossi Castle</li>
              <li className="flex items-center gap-3"><span className="text-autumn-400">✓</span> Aphrodite&apos;s Rock — birthplace of the mythology</li>
              <li className="flex items-center gap-3"><span className="text-autumn-400">✓</span> Coastal scenery on a cruise-timed day</li>
              <li className="flex items-center gap-3"><span className="text-autumn-400">✓</span> Comfortable pace with return-to-ship confidence</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shore-excursions/best-of-cyprus" className="btn-accent">
                View this excursion
              </Link>
              <Link href="/compare/best-excursion-first-time-visitors" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20">
                Why it wins
              </Link>
            </div>
          </div>
          <div className="card-signature overflow-hidden p-0">
            <div className="relative aspect-[16/10]">
              <ResponsiveImage
                image={image}
                role="card"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-600 leading-relaxed">
                The single best introduction to Cyprus in one day — ancient theatre, Crusader castle, Aphrodite mythology and coastal scenery, carefully timed for cruise passengers. Ideal for first-time visitors with 8+ usable hours ashore.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
