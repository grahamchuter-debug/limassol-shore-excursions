import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { ExperienceSelector } from "@/components/ExperienceSelector";
import { VisitorTypeSelector } from "@/components/VisitorTypeSelector";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, travelGuideSchema } from "@/lib/schema";
import { coreSections, getHomepageFaqs } from "@/data/homepage";
import { getFeaturedExcursions } from "@/data/excursions";
import { siteImages, getExcursionImage } from "@/lib/images";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { PreloadImage } from "@/components/PreloadImage";
import { SpiritOfCyprus } from "@/components/SpiritOfCyprus";
import { HonestAdvice } from "@/components/HonestAdvice";
import { EditorsChoice } from "@/components/EditorsChoice";
import { CruisePassengerRatings } from "@/components/CruisePassengerRatings";
import { ArrivalTimeline } from "@/components/ArrivalTimeline";
import { ExcursionCategories } from "@/components/ExcursionCategories";
import { MediterraneanLinks } from "@/components/MediterraneanLinks";

export const metadata = buildMetadata({
  title: "Limassol Shore Excursions & Cyprus Cruise Planning Guide",
  description:
    "Gateway to the Island of Aphrodite — carefully selected Limassol shore excursions, honest port advice, cruise ship schedules and planning guides for Cyprus port days.",
  path: "/",
  keywords: [
    "Limassol shore excursions",
    "Cyprus cruise excursion",
    "Limassol cruise port",
    "Kourion from cruise ship",
    "best Limassol shore excursions",
    "Aphrodite's Rock tour",
    "Limassol cruise ship schedule",
  ],
});

const SITE_DESCRIPTION =
  "Gateway to the Island of Aphrodite — carefully selected Limassol shore excursions, honest port advice and planning guides for Cyprus cruise passengers.";

export default function HomePage() {
  const faqs = getHomepageFaqs();
  const featured = getFeaturedExcursions().slice(0, 6);
  const wowImage = getExcursionImage("ultimate-cyprus-experience");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          faqSchema(faqs),
          travelGuideSchema({
            title: "Limassol Shore Excursions & Cyprus Cruise Planning Guide",
            description: SITE_DESCRIPTION,
            path: "/",
          }),
        ]}
      />

      <section className="home-hero">
        <PreloadImage base={siteImages.hero.base} role="hero" />
        <ResponsiveImage
          image={siteImages.hero}
          role="hero"
          priority
          className="absolute inset-0 block h-full w-full"
          imgClassName="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container-wide relative z-10 px-4 sm:px-6 lg:px-8">
          <p className="section-eyebrow mb-2 text-coastal-100">Limassol · Gateway to Cyprus</p>
          <h1 className="home-hero-heading">
            Gateway to the Island of Aphrodite
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Explore carefully selected shore excursions from Limassol to ancient cities, mountain villages, vineyards and breathtaking coastal scenery.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shore-excursions" className="btn-accent">Explore Shore Excursions</Link>
            <Link href="/cruise-planner" className="btn-secondary bg-white/10 text-white border-white/30 hover:bg-white/20">
              Help Me Choose My Cyprus Adventure
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            <span className="inline-flex items-center gap-2"><span aria-hidden="true">✓</span> Return-to-ship confidence</span>
            <span className="inline-flex items-center gap-2"><span aria-hidden="true">✓</span> Carefully selected excursions</span>
            <span className="inline-flex items-center gap-2"><span aria-hidden="true">✓</span> Licensed local guides</span>
            <span className="inline-flex items-center gap-2"><span aria-hidden="true">✓</span> Honest recommendations</span>
            <span className="inline-flex items-center gap-2"><span aria-hidden="true">✓</span> Secure booking</span>
          </div>
        </div>
      </section>

      <ExperienceSelector />

      <SpiritOfCyprus />

      <HonestAdvice />

      <EditorsChoice />

      <VisitorTypeSelector />

      <ExcursionCategories />

      <section className="section-padding bg-coastal-50">
        <div className="container-wide">
          <p className="section-eyebrow">Everything for your Limassol cruise</p>
          <h2 className="section-title mt-2">The definitive Limassol cruise planning hub</h2>
          <p className="section-subtitle">Not just an excursion catalogue — the full picture from gangway to Kourion, Aphrodite&apos;s Rock, Troodos villages and back to your ship.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreSections.map((s) => (
              <Link key={s.slug} href={s.href} className="nav-card group flex h-full flex-col">
                <span className="font-display text-2xl font-bold text-coastal-200">{s.number}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-gray-900 group-hover:text-coastal-800">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-gray-600">{s.description}</p>
                <span className="mt-3 text-sm font-semibold text-maple-600">{s.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="section-title">Featured Shore Excursions</h2>
              <p className="section-subtitle">Cruise-timed tours across Cyprus — never oversold.</p>
            </div>
            <Link href="/shore-excursions" className="btn-secondary shrink-0">All Excursions</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((e) => {
              const image = getExcursionImage(e.slug);
              const isEditorsChoice = e.slug === "best-of-cyprus";
              return (
                <Link key={e.slug} href={`/shore-excursions/${e.slug}`} className="card-editorial group overflow-hidden">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <ResponsiveImage
                    image={image}
                    role="card"
                    imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                    <div className="absolute inset-0 bg-gradient-to-t from-coastal-900/55 via-transparent to-transparent" aria-hidden="true" />
                    {isEditorsChoice ? (
                      <span className="absolute left-3 top-3 badge-editors-choice">⭐ Editor&apos;s Choice</span>
                    ) : (
                      <span className="absolute left-3 top-3 pill bg-white/90">{e.category}</span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-coastal-800">{e.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{e.tagline}</p>
                    <p className="mt-3 text-xs font-medium text-coastal-700">{e.duration} · {e.pace}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding section-signature-hero">
        <div className="container-wide relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="section-eyebrow text-coastal-200">Future WOW</p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Ultimate Cyprus Experience
              </h2>
              <p className="mt-4 text-lg text-white/85 leading-relaxed">
                The premium exclusive Cyprus day — maximum 8 guests, luxury vehicle, Kourion, Kolossi, a mountain village, Commandaria tasting, local lunch and a return-to-ship guarantee.
              </p>
              <p className="mt-4 text-base text-white/70 leading-relaxed">
                Not a standard coach product. Intimate pacing, flexible island routing and the fullest expression of Cyprus from Limassol New Port.
              </p>
              <div className="mt-8">
                <Link href="/shore-excursions/ultimate-cyprus-experience" className="btn-accent">
                  Discover the Ultimate Experience
                </Link>
              </div>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl">
              <ResponsiveImage
                image={wowImage}
                role="card"
                imgClassName="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coastal-900/50 to-transparent" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <CruisePassengerRatings />

      <ArrivalTimeline />

      <section className="section-padding bg-coastal-50">
        <div className="container-wide grid gap-6 lg:grid-cols-2">
          <div className="card-feature">
            <h3 className="font-display text-xl font-bold text-gray-900">Kourion or Troodos?</h3>
            <p className="mt-3 text-gray-700">Cliff-top archaeology or mountain villages? Our comparison helps you match Cyprus to your hours ashore and interests.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/compare/kourion-or-troodos-mountains" className="btn-secondary text-sm">Kourion or Troodos</Link>
              <Link href="/compare/is-aphrodites-rock-worth-visiting" className="btn-secondary text-sm">Is Aphrodite&apos;s Rock worth it?</Link>
            </div>
          </div>
          <div className="card-accent">
            <h3 className="font-display text-xl font-bold text-gray-900">Independent or guided?</h3>
            <p className="mt-3 text-gray-700">Marina and Old Town are easy by taxi. Multi-stop island days favour organised or private tours for timing — our guides help you choose.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/compare/can-you-explore-limassol-independently" className="btn-secondary text-sm">Compare options</Link>
              <Link href="/guides/one-day-in-cyprus" className="btn-secondary text-sm">One day in Cyprus</Link>
              <Link href="/guides/independent-limassol-guide" className="btn-secondary text-sm">Independent guide</Link>
            </div>
          </div>
        </div>
      </section>

      <MediterraneanLinks />

      <section className="section-padding bg-coastal-900 text-white">
        <div className="container-wide max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Build your personalised Limassol cruise plan</h2>
          <p className="mt-4 text-white/85">Enter your arrival and departure times, interests and travel style — get tailored excursions, guides and a realistic day plan with return-to-ship confidence.</p>
          <Link href="/cruise-planner" className="btn-accent mt-8 inline-flex">Start the Cruise Planner</Link>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl">
          <FAQSection faqs={faqs} title="Limassol Cruise Planning FAQs" />
        </div>
      </section>
    </>
  );
}
