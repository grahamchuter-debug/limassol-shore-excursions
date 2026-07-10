import Link from "next/link";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { siteImages } from "@/lib/images";

export function SpiritOfCyprus() {
  return (
    <section className="section-padding bg-coastal-900 text-white">
      <div className="container-wide">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-eyebrow text-coastal-200">The spirit of Cyprus</p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              An island shaped by Greeks, Romans, Byzantines, Crusaders, Venetians and Ottomans
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/85">
              <p>
                From ancient amphitheatres overlooking the Mediterranean to traditional mountain villages and vineyards producing Commandaria wine, every excursion reveals another layer of the island&apos;s story.
              </p>
              <p>
                Limassol is the Gateway to Cyprus — a single port day that can stretch from cliff-top Kourion to Crusader Kolossi, Aphrodite&apos;s Rock and the cooler Troodos foothills.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/guides/ancient-cyprus-guide" className="btn-accent">Ancient Cyprus Guide</Link>
              <Link href="/guides/independent-limassol-guide" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20">
                Independent Guide
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
            <ResponsiveImage
              image={siteImages.hero}
              role="card"
              imgClassName="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coastal-900/40 to-transparent" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
