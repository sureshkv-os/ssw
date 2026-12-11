import type { Metadata } from "next"
import { ShieldCheck } from "lucide-react"
import { SmartImage } from "@/components/ui/smart-image"
import { Reveal } from "@/components/ui/reveal"
import { PageHero } from "@/components/site/page-hero"
import { SectionHeading } from "@/components/site/section-heading"
import { Testimonials } from "@/components/site/testimonials"
import { CtaBand } from "@/components/site/cta-band"
import { site, stats, trustBadges, pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Twenty years of sofa craftsmanship in Bangalore, led by founder Vicky Anand. Meet the workshop behind Shanthi Sofa Works.",
  path: "/about/",
})

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Two decades of honest craft"
        subtitle="Shanthi Sofa Works began with a simple belief: a well-made sofa should be built with care and repaired with the same. Twenty years on, that belief still runs the workshop."
        image="/images/site/about-workshop.webp"
        imageAlt="The Shanthi Sofa Works workshop"
      />

      {/* Founder story */}
      <section className="section">
        <div className="container-tight grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <SmartImage
              src="/images/site/about-founder.webp"
              alt={`${site.founder}, founder of ${site.name}`}
              aspect="aspect-[4/5]"
              className="rounded-3xl ring-1 ring-border"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow={`Founder · ${site.founder}`}
              title="Built by hand, backed by a name"
              className="max-w-none"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                What started as one craftsman&rsquo;s workshop has grown into a
                trusted name across Bangalore — but the way we work hasn&rsquo;t
                changed. {site.founder} still personally oversees the pieces that
                leave our workshop.
              </p>
              <p>
                We make new sofas to order and restore old ones with the same
                pair of hands, the same materials and the same standard. No
                outsourcing, no shortcuts — just furniture we&rsquo;re proud to
                put our name on.
              </p>
              <p>
                Over 2,500 families have trusted us with their living rooms. We
                treat every one like it&rsquo;s our own.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-primary py-16 text-primary-foreground">
        <div className="container-tight grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label} className="text-center">
              <div className="font-heading text-4xl font-medium md:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-primary-foreground/70">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-tight">
          <SectionHeading
            align="center"
            eyebrow="What we promise"
            title="The Shanthi standard"
            subtitle="The things we never compromise on."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((b, i) => (
              <Reveal key={b} delay={(i % 4) * 0.06}>
                <div className="flex h-full flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6">
                  <span className="flex size-11 items-center justify-center rounded-full bg-brand/15 text-brand">
                    <ShieldCheck className="size-5" />
                  </span>
                  <p className="font-medium">{b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  )
}
