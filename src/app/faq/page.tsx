import type { Metadata } from "next"
import { PageHero } from "@/components/site/page-hero"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { FactsBox } from "@/components/site/facts-box"
import { Reveal } from "@/components/ui/reveal"
import { PhotoCta } from "@/components/site/landing"
import { JsonLd } from "@/components/site/json-ld"
import { faqPageSchema } from "@/lib/schema"
import { pageMetadata, site } from "@/lib/site"
import { faqBank } from "@/lib/seo"

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sofa Repair & Upholstery FAQ — Bangalore",
    description: `Answers on sofa repair cost, recliner repair, reupholstery time, leather repair, warranty, areas served and how to book. Free inspection. Call ${site.phoneDisplay}.`,
    path: "/faq/",
  }),
  title: {
    absolute: "Sofa Repair & Upholstery FAQ — Bangalore | Shanthi Sofa Works",
  },
}

const schemaItems = faqBank.map((f) => ({ q: f.q, a: `${f.short} ${f.detail}` }))

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(schemaItems)} />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq/" },
        ]}
      />
      <PageHero
        eyebrow="Questions, answered"
        title="Sofa repair & upholstery FAQ"
        subtitle="Straight answers to what people in Bangalore ask us most — about cost, time, warranty, brands, areas we cover and how to book."
      />

      <section className="section">
        <div className="container-tight">
          <Reveal className="mb-12">
            <FactsBox />
          </Reveal>
          <div className="mx-auto max-w-3xl divide-y divide-border">
            {faqBank.map((f) => (
              <div key={f.q} className="py-8 first:pt-0">
                <h2 className="text-lg font-semibold leading-snug">{f.q}</h2>
                <p className="mt-3 font-medium leading-relaxed text-foreground">
                  {f.short}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PhotoCta />
    </>
  )
}
