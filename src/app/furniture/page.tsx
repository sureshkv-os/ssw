import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SmartImage } from "@/components/ui/smart-image"
import { Reveal } from "@/components/ui/reveal"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { Gallery } from "@/components/site/gallery"
import { CtaBand } from "@/components/site/cta-band"
import { productCategories, foamOptions, buildProcess, pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "New Sofas & Furniture",
  description:
    "Custom sofas, sectionals and seating handcrafted in Bangalore — your size, fabric, foam and frame, built to last.",
  path: "/furniture/",
})

const galleryImages = Array.from({ length: 8 }, (_, i) => ({
  src: `/images/gallery/gallery_${i + 1}.webp`,
  alt: `Furniture handcrafted by Shanthi Sofa Works, example ${i + 1}`,
}))

export default function FurniturePage() {
  return (
    <>
      <PageHero
        eyebrow="New sofas & furniture"
        title="Made for your space, down to the inch"
        subtitle="From a compact two-seater to a grand sectional, every piece is designed around your room, your comfort and your style — then handcrafted in our own workshop."
        image="/images/site/hero-furniture.webp"
        imageAlt="A newly made custom sofa"
        ctaLabel="Start your custom sofa"
        ctaHref="/contact"
      />

      {/* Categories */}
      <section className="section">
        <div className="container-tight">
          <SectionHeading
            align="center"
            eyebrow="What we make"
            title="A shape for every room"
            subtitle="Pick a starting point — then customise the size, fabric, foam and finish."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                <Card className="group h-full pt-0">
                  <SmartImage
                    src={p.image}
                    alt={p.title}
                    aspect="aspect-[16/10]"
                    imgClassName="group-hover:scale-105"
                  />
                  <CardContent>
                    <h3 className="font-heading text-lg font-medium">{p.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {p.blurb}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Build process */}
      <section className="section bg-secondary/40">
        <div className="container-tight">
          <SectionHeading
            eyebrow="How it's made"
            title="From idea to living room"
            subtitle="A simple, hands-on process — with you involved at every step."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {buildProcess.map((step, i) => (
              <Reveal key={step.step} delay={(i % 4) * 0.06}>
                <div className="flex h-full flex-col">
                  <span className="font-heading text-3xl font-medium text-brand">
                    {step.step}
                  </span>
                  <div className="mt-3 h-px w-10 bg-brand/40" />
                  <h3 className="mt-4 font-heading text-lg font-medium">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.blurb}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Foam options */}
      <section className="section">
        <div className="container-tight grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Comfort, your way"
            title="Choose exactly how it feels"
            subtitle="The right foam changes everything. We help you pick the firmness and feel that suits how you live — and we rebuild it when it's time."
            className="max-w-none"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {foamOptions.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.06}>
                <div className="flex h-full gap-3 rounded-2xl border border-border bg-card p-5">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" />
                  <div>
                    <div className="font-medium">{f.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {f.blurb}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-secondary/40">
        <div className="container-tight">
          <SectionHeading
            align="center"
            eyebrow="Our work"
            title="Recently crafted"
            subtitle="A few pieces that have gone home to Bangalore living rooms."
          />
          <Reveal className="mt-14">
            <Gallery images={galleryImages} />
          </Reveal>
          <Reveal className="mt-10 text-center">
            <Button asChild variant="ghost" className="h-10 gap-1.5">
              <Link href="/contact">
                Commission your own <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Let's design your perfect sofa"
        subtitle="Tell us about your space and how you like to relax. We'll bring samples to your door and quote it free."
      />
    </>
  )
}
