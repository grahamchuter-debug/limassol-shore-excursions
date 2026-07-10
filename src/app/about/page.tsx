import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlanningLinks } from "@/components/PlanningLinks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const path = "/about";

export const metadata = buildMetadata({
  title: "About Limassol Shore Excursions",
  description: "About Limassol Shore Excursions — an independent Limassol cruise planning authority for port-day passengers visiting Limassol New Port and Cyprus.",
  path,
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About", path },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), webPageSchema({ title: "About Limassol Shore Excursions", description: "About Limassol Shore Excursions.", path })]} />
      <PageHero title="About Limassol Shore Excursions" subtitle="An independent planning authority built for cruise passengers calling at Limassol — Gateway to the Island of Aphrodite." compact />
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          <div className="prose-body">
            <p>
              {SITE.name} is an independent planning resource for cruise passengers calling at Limassol. Whether you have one day ashore at Limassol New Port or want to understand Kourion, Aphrodite&apos;s Rock, Troodos and Commandaria country before you sail, our goal is to make your port day simple and confident.
            </p>
            <p>
              We focus on the practical decisions that shape a good Limassol cruise day: how far Kourion is from the terminal, whether Troodos fits your hours, when a guided excursion beats travelling independently, and how to build a realistic return-to-ship buffer.
            </p>
            <p>
              Our guides are written for real cruise timings, not generic Cyprus tourism. We highlight Greco-Roman archaeology, Crusader castles, mythology, mountain villages, wine traditions and honest editorial comparisons when you must choose one anchor sight. Ship schedules and transfer times are indicative — always confirm all-aboard times with your cruise line.
            </p>
            <p>
              Have a question we haven&apos;t answered? <a href="/enquire">Get in touch</a> and we&apos;ll help you plan.
            </p>
          </div>
          <div className="mt-12">
            <PlanningLinks />
          </div>
        </div>
      </section>
    </>
  );
}
