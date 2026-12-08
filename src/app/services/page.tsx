import type { Metadata } from "next"
import Image from "next/image"
import { Check, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SmartImage } from "@/components/ui/smart-image"
import { Reveal } from "@/components/ui/reveal"
import {
  Comparison,
  ComparisonItem,
  ComparisonHandle,
} from "@/components/ui/comparison"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { CtaBand } from "@/components/site/cta-band"
import {
  services,
  beforeAfter,
  repairProcess,
  repairVsReplace,
  faqs,
} from "@/lib/site"

export const metadata: Metadata = {
  title: "Sofa Repair & Restoration",
  description:
    "Reupholstery, frame & spring repair, recliner fixes, leather restoration, cleaning and foam replacement across Bangalore. Free doorstep inspection.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Repair & restoration"
        title="Love it again, don't replace it"
        subtitle="Sagging cushions, a torn arm, a recliner that won't recline — most sofas are worth saving. We restore them to feel and look brand new, usually for far less than buying new."
        image="/images/placeholders/hero-services.webp"
        imageAlt="A craftsman restoring a sofa"
        ctaLabel="Book a free inspection"
        ctaHref="/contact"
      />

      {/* Services grid */}
      <section className="section">
        <div className="container-tight">
          <SectionHeading
            align="center"
            eyebrow="What we restore"
            title="Every kind of sofa trouble"
            subtitle="From a quick fix to a full transformation — all done by our own craftsmen."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                <Card className="group h-full pt-0">
                  <SmartImage
                    src={s.image}
                    alt={s.title}
                    aspect="aspect-[16/10]"
                    imgClassName="group-hover:scale-105"
                  />
                  <CardContent>
                    <h3 className="font-heading text-lg font-medium">{s.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {s.blurb}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Before / after */}
      <section className="section bg-secondary/40">
        <div className="container-tight">
          <SectionHeading
            align="center"
            eyebrow="See the difference"
            title="Before & after"
            subtitle="Drag the slider on each photo to reveal the transformation."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {beforeAfter.map((item, i) => (
              <Reveal key={item.id} delay={(i % 2) * 0.08}>
                <div className="overflow-hidden rounded-3xl bg-card ring-1 ring-border">
                  <Comparison className="aspect-[4/3] w-full">
                    <ComparisonItem position="start">
                      <Image
                        src={item.before}
                        alt="Sofa before restoration"
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <Badge className="absolute left-3 top-3 z-10 bg-foreground/70 text-background">
                        Before
                      </Badge>
                    </ComparisonItem>
                    <ComparisonItem position="end">
                      <Image
                        src={item.after}
                        alt="Sofa after restoration by Shanthi Sofa Works"
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <Badge className="absolute right-3 top-3 z-10 bg-brand text-brand-foreground">
                        After
                      </Badge>
                    </ComparisonItem>
                    <ComparisonHandle />
                  </Comparison>
                  <div className="p-4 text-center text-sm font-medium text-muted-foreground">
                    Restored by Shanthi Sofa Works
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Repair vs replace */}
      <section className="section">
        <div className="container-tight">
          <SectionHeading
            align="center"
            eyebrow="Repair or replace?"
            title="Why restoring usually wins"
            subtitle="If the frame is sound, repair keeps what you love for a fraction of the cost."
          />
          <Reveal className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl ring-1 ring-border">
            <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-primary text-primary-foreground">
              <div className="p-4 text-sm font-medium" />
              <div className="p-4 text-center text-sm font-medium">Restore with us</div>
              <div className="p-4 text-center text-sm font-medium text-primary-foreground/70">
                Buy new
              </div>
            </div>
            {repairVsReplace.map((row, i) => (
              <div
                key={row.point}
                className={`grid grid-cols-[1.4fr_1fr_1fr] items-center ${
                  i % 2 ? "bg-secondary/40" : "bg-card"
                }`}
              >
                <div className="p-4 text-sm font-medium">{row.point}</div>
                <div className="flex items-center justify-center gap-2 p-4 text-center text-sm">
                  <Check className="size-4 shrink-0 text-brand" />
                  <span>{row.repair}</span>
                </div>
                <div className="flex items-center justify-center gap-2 p-4 text-center text-sm text-muted-foreground">
                  <X className="size-4 shrink-0 opacity-50" />
                  <span>{row.replace}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-secondary/40">
        <div className="container-tight">
          <SectionHeading
            eyebrow="How it works"
            title="Our six-step restoration"
            subtitle="Clear, honest and done right — start to finish."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {repairProcess.map((step, i) => (
              <Reveal key={step.step} delay={(i % 3) * 0.06}>
                <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6">
                  <span className="font-heading text-2xl font-medium text-brand">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-medium">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {step.blurb}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-tight grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Good to know"
            title="Questions, answered"
            subtitle="Still unsure? Call or WhatsApp us — we're happy to help."
            className="max-w-none"
          />
          <Reveal>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-base font-medium">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Book your free doorstep inspection"
        subtitle="We'll come to you, assess your sofa honestly, and give you a clear quote — no obligation."
      />
    </>
  )
}
