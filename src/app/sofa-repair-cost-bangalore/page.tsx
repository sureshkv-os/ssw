import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { FactsBox } from "@/components/site/facts-box"
import { Reveal } from "@/components/ui/reveal"
import { PriceTable, PhotoCta, FaqSection } from "@/components/site/landing"
import { pageMetadata, site } from "@/lib/site"
import { faqBank } from "@/lib/seo"

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sofa Repair Cost in Bangalore — Price Guide",
    description: `Transparent sofa repair, re-upholstery, recliner and foam replacement price guide for Bangalore. Free inspection, fixed written quote. Call ${site.phoneDisplay}.`,
    path: "/sofa-repair-cost-bangalore/",
  }),
  title: {
    absolute:
      "Sofa Repair Cost in Bangalore — Price Guide | Shanthi Sofa Works",
  },
}

// Cost-related questions pulled from the AEO bank for this page's FAQ + schema.
const costQuestions = [
  "How much does sofa repair cost in Bangalore?",
  "How much does recliner repair cost in Bangalore?",
  "How much does foam replacement cost for a 3-seater?",
  "How much does a custom sofa cost in Bangalore?",
  "Should I repair my sofa or buy a new one?",
  "Is the inspection really free?",
]
const costFaqs = faqBank
  .filter((f) => costQuestions.includes(f.q))
  .map((f) => ({ q: f.q, a: `${f.short} ${f.detail}` }))

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Sofa Repair Cost", path: "/sofa-repair-cost-bangalore/" },
        ]}
      />
      <PageHero
        eyebrow="Transparent pricing"
        title="Sofa repair cost in Bangalore"
        subtitle="Honest, upfront pricing with no hidden charges. The inspection is free, and your final price is always confirmed in writing before any work begins."
      />

      <section className="section">
        <div className="container-tight grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <div>
            <PriceTable />
            <div className="mt-8 rounded-2xl border border-border bg-secondary/40 p-6 text-sm leading-relaxed text-muted-foreground">
              <p className="font-medium text-foreground">How our pricing works</p>
              <p className="mt-2">
                Every sofa is different, so we don&rsquo;t pretend one price fits
                all. After a free doorstep inspection we give you a fixed,
                itemised quote in writing. You only pay if you approve it — there
                is no charge for the visit or the quote, and no obligation to go
                ahead.
              </p>
            </div>
          </div>
          <Reveal>
            <FactsBox />
          </Reveal>
        </div>
      </section>

      <FaqSection
        items={costFaqs}
        title="Pricing questions, answered"
        subtitle="The honest answers to what people ask us most about cost."
      />
      <PhotoCta />
    </>
  )
}
