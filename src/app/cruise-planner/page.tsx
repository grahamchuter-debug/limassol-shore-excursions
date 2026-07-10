import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LimassolCruisePlanner } from "@/components/LimassolCruisePlanner";
import { PlanningLinks } from "@/components/PlanningLinks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { siteImages } from "@/lib/images";

const path = "/cruise-planner";
const description =
  "Build a personalised Limassol cruise plan. Enter your arrival and departure times, party size, interests, mobility, budget and travel style — get tailored Cyprus excursions, guides and a realistic day plan.";

export const metadata = buildMetadata({
  title: "Limassol Cruise Planner",
  description,
  path,
  keywords: ["Limassol cruise planner", "Cyprus cruise day plan", "Limassol port day itinerary"],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Limassol Cruise Planner", path },
];

export default function CruisePlannerPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), webPageSchema({ title: "Limassol Cruise Planner", description, path })]} />
      <PageHero
        title="Limassol Cruise Planner"
        subtitle="Tell us your ship's hours ashore, who is travelling and what you enjoy — get editorial itinerary recommendations from Editor's Choice Best of Cyprus to Troodos, wine villages and independent marina walks."
        imageSrc={siteImages.hero.src}
        imageAlt={siteImages.hero.alt}
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <Breadcrumbs items={breadcrumbs} />
          <LimassolCruisePlanner />
          <div className="mt-12">
            <PlanningLinks />
          </div>
        </div>
      </section>
    </>
  );
}
