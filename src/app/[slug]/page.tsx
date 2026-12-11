import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Reveal } from "@/components/ui/reveal"
import { PageHero } from "@/components/site/page-hero"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { FactsBox } from "@/components/site/facts-box"
import { Testimonials } from "@/components/site/testimonials"
import { BeforeAfter } from "@/components/site/before-after"
import { JsonLd } from "@/components/site/json-ld"
import {
  WhatList,
  BookingSteps,
  PriceTable,
  PhotoCta,
  FaqSection,
} from "@/components/site/landing"
import { serviceSchema } from "@/lib/schema"
import { site, ogImage, beforeAfter } from "@/lib/site"
import {
  servicePages,
  servicePageBySlug,
  areaPages,
  areaPageBySlug,
} from "@/lib/seo"

export const dynamicParams = false

export function generateStaticParams() {
  return [...servicePages, ...areaPages].map((p) => ({ slug: p.slug }))
}

// The sofa-repair service drives the area pages' "what we fix" content.
const repairBase = servicePageBySlug["sofa-repair-bangalore"]

function areaMeta(area: string, slug: string): Metadata {
  const title = `Sofa Repair in ${area} | Shanthi Sofa Works — Free Inspection`
  const description = `Sofa repair, re-upholstery and recliner repair in ${area}, Bangalore. Free doorstep inspection and a fixed written quote. Call ${site.phoneDisplay}.`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${slug}/` },
    openGraph: { title, description, url: `/${slug}/`, images: [ogImage] },
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = servicePageBySlug[slug]
  if (service) {
    return {
      title: { absolute: service.title },
      description: service.metaDescription,
      alternates: { canonical: `/${slug}/` },
      openGraph: {
        title: service.title,
        description: service.metaDescription,
        url: `/${slug}/`,
        images: [ogImage],
      },
    }
  }
  const area = areaPageBySlug[slug]
  if (area) return areaMeta(area.area, slug)
  return {}
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = servicePageBySlug[slug]
  if (service) return <ServiceLanding slug={slug} />
  const area = areaPageBySlug[slug]
  if (area) return <AreaLanding slug={slug} />
  notFound()
}

function ServiceLanding({ slug }: { slug: string }) {
  const p = servicePageBySlug[slug]
  const showBeforeAfter = slug !== "custom-sofa-manufacturing-bangalore"
  const faqAnswers = p.faqs
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: p.service,
          description: p.metaDescription,
          url: `${site.url}/${slug}/`,
        })}
      />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: p.service, path: `/${slug}/` },
        ]}
      />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.h1}
        subtitle={p.intro[0]}
        image={p.image}
        imageAlt={p.imageAlt}
        ctaLabel="Book a free inspection"
        ctaHref="/contact"
      />

      <section className="section">
        <div className="container-tight grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            {p.intro.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <div className="pt-4">
              <WhatList heading={p.listHeading} items={p.listItems} />
            </div>
          </div>
          <Reveal>
            <FactsBox />
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-tight">
          <h2 className="heading text-2xl md:text-3xl">Price guide</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            A rough guide to what this work involves. Your exact price is
            confirmed in writing after the free inspection.
          </p>
          <div className="mt-6">
            <PriceTable only={p.priceServices} />
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-tight">
          <BookingSteps />
        </div>
      </section>

      {showBeforeAfter && (
        <section className="section pt-0">
          <div className="container-tight">
            <h2 className="heading text-2xl md:text-3xl">Before & after</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Real restoration jobs by our own craftsmen. Drag the slider to
              compare.
            </p>
            <div className="mt-8">
              <BeforeAfter items={beforeAfter} />
            </div>
          </div>
        </section>
      )}

      <Testimonials />
      <FaqSection items={faqAnswers} />
      <PhotoCta />
    </>
  )
}

function AreaLanding({ slug }: { slug: string }) {
  const a = areaPageBySlug[slug]
  const faqAnswers = [
    {
      q: `Do you do sofa repair in ${a.area}?`,
      a: `Yes. We cover ${a.area} and all of Bangalore from our Koramangala base, with free doorstep inspection and a fixed written quote. ${a.localNote}`,
    },
    ...repairBase.faqs,
  ]
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Sofa Repair",
          description: `Sofa repair, re-upholstery and recliner repair in ${a.area}, Bangalore.`,
          url: `${site.url}/${slug}/`,
          areaName: a.area,
        })}
      />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: `Sofa Repair in ${a.area}`, path: `/${slug}/` },
        ]}
      />
      <PageHero
        eyebrow={`Sofa services in ${a.area}`}
        title={`Sofa Repair in ${a.area}, Bangalore`}
        subtitle={`${a.localNote} Free doorstep inspection, an honest written quote, and workmanship backed by warranty.`}
        image={repairBase.image}
        imageAlt={`Sofa repair in ${a.area}, Bangalore`}
        ctaLabel="Book a free inspection"
        ctaHref="/contact"
      />

      <section className="section">
        <div className="container-tight grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Shanthi Sofa Works has restored and built sofas for homes across{" "}
              {a.area} for over 20 years. Whatever the problem — a sagging seat,
              a torn cover, a recliner that won&rsquo;t move or peeling leather —
              we inspect for free, quote in writing, and fix most pieces at your
              doorstep.
            </p>
            <p>
              Because we&rsquo;re based in Koramangala with our own in-house
              craftsmen and no middlemen, {a.area} is well within our same-day
              service area for inspection, and we handle collection and return
              for any workshop jobs.
            </p>
            <div className="pt-4">
              <WhatList heading="What we fix" items={repairBase.listItems} />
            </div>
          </div>
          <Reveal>
            <FactsBox />
          </Reveal>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-tight">
          <h2 className="heading text-2xl md:text-3xl">
            Our services in {a.area}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((s) => (
              <Card key={s.slug} className="group h-full">
                <CardContent className="flex h-full flex-col p-6">
                  <h3 className="font-heading text-lg">{s.service}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.intro[0]}
                  </p>
                  <Link
                    href={`/${s.slug}/`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand"
                  >
                    Learn more <ArrowRight className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-tight">
          <h2 className="heading text-2xl md:text-3xl">Price guide</h2>
          <div className="mt-6">
            <PriceTable />
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-tight">
          <BookingSteps />
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-tight">
          <h2 className="heading text-2xl md:text-3xl">Before & after</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Real restoration jobs by our own craftsmen. Drag the slider to
            compare.
          </p>
          <div className="mt-8">
            <BeforeAfter items={beforeAfter} />
          </div>
        </div>
      </section>

      <Testimonials />
      <FaqSection items={faqAnswers} />
      <PhotoCta />
    </>
  )
}
