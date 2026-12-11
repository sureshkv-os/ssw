import Link from "next/link"
import { ArrowRight, Phone, Hammer, Sofa, ShieldCheck, Clock, HandCoins } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SmartImage } from "@/components/ui/smart-image"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { Testimonials } from "@/components/site/testimonials"
import { AreasServed } from "@/components/site/areas-served"
import { CtaBand } from "@/components/site/cta-band"
import { TrustBar } from "@/components/site/trust-bar"
import {
  productCategories,
  services,
  stats,
  trustBadges,
  telLink,
} from "@/lib/site"

// Map the homepage service cards to their dedicated SEO landing pages so the
// homepage passes link equity to them (and users land on the focused page).
const serviceHref: Record<string, string> = {
  repair: "/sofa-repair-bangalore/",
  upholstery: "/sofa-upholstery-bangalore/",
  recliner: "/recliner-repair-bangalore/",
  leather: "/leather-sofa-repair-bangalore/",
  foam: "/cushion-foam-replacement-bangalore/",
  cleaning: "/services/",
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-tight grid items-center gap-12 pt-14 pb-10 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-16">
          <Reveal>
            <span className="eyebrow">Bangalore · Sofa makers & restorers</span>
            <h1 className="heading mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Sofas worth coming home to.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              For over twenty years we&rsquo;ve handcrafted custom sofas and
              restored much-loved ones to life — all made in Bangalore, by our
              own craftsmen, with a free doorstep quote.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 gap-2 px-6 text-base bg-brand text-brand-foreground hover:bg-brand/90"
              >
                <Link href="/contact">
                  Get a free quote <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 gap-2 px-6 text-base">
                <a href={telLink}>
                  <Phone className="size-4" /> Call us
                </a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-2xl font-medium md:text-3xl">
                    {s.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <SmartImage
              src="/images/site/hero-home.webp"
              alt="A handcrafted sofa in a bright Bangalore living room"
              aspect="aspect-[4/5] sm:aspect-[3/2] lg:aspect-[4/5]"
              className="rounded-3xl shadow-xl shadow-foreground/5 ring-1 ring-border"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-lg sm:block">
              <div className="flex items-center gap-2 text-sm font-medium">
                <ShieldCheck className="size-4 text-brand" />
                Workmanship warranty
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <TrustBar />

      {/* Two pillars */}
      <section className="section pt-6 md:pt-10">
        <div className="container-tight">
          <SectionHeading
            align="center"
            eyebrow="Two crafts, one workshop"
            title="However you need us"
            subtitle="Whether you're dreaming up a new sofa or reviving one you already love, it's the same hands and the same care."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <PillarCard
              href="/furniture"
              image="/images/site/pillar-furniture.webp"
              icon={<Sofa className="size-5" />}
              kicker="New sofas & furniture"
              title="Built to order, built to last"
              blurb="Custom sofas, sectionals and seating designed around your space, your fabric and your comfort."
              cta="Explore furniture"
            />
            <PillarCard
              href="/services"
              image="/images/site/pillar-repair.webp"
              icon={<Hammer className="size-5" />}
              kicker="Repair & restoration"
              title="Make it feel new again"
              blurb="Reupholstery, frame and spring repair, recliner fixes and leather restoration — often for a fraction of replacing."
              cta="Explore services"
            />
          </div>
        </div>
      </section>

      {/* Featured furniture */}
      <section className="section bg-secondary/40">
        <div className="container-tight">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="New furniture"
              title="A piece for every room"
              subtitle="A glimpse of what we make. Everything is customisable."
            />
            <Reveal>
              <Button asChild variant="ghost" className="h-10 gap-1.5">
                <Link href="/furniture">
                  View all <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {productCategories.slice(0, 4).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 0.06}>
                <Link href="/furniture" className="group block">
                  <SmartImage
                    src={p.image}
                    alt={p.title}
                    className="rounded-2xl ring-1 ring-border"
                    imgClassName="group-hover:scale-105"
                  />
                  <h3 className="mt-4 font-heading text-lg font-medium">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services highlight */}
      <section className="section">
        <div className="container-tight">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Repair & restoration"
              title="We fix what you love"
              subtitle="Honest advice first — we'll always tell you when a repair beats a replacement."
            />
            <Reveal>
              <Button asChild variant="ghost" className="h-10 gap-1.5">
                <Link href="/services">
                  All services <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                <Link href={serviceHref[s.slug] ?? "/services"} className="group block h-full">
                  <Card className="h-full overflow-hidden border-border/70 pt-0 transition-shadow hover:shadow-lg">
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
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container-tight grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Why Shanthi Sofa Works</span>
            <h2 className="heading mt-4 text-3xl md:text-4xl lg:text-5xl">
              Craftsmanship you can sit on
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-primary-foreground/75">
              Every sofa is made and every repair done in our own workshop — no
              middlemen, no shortcuts. That&rsquo;s how we&rsquo;ve earned 2500+
              happy homes across Bangalore.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: <HandCoins className="size-5" />, title: "Fair pricing", text: "Transparent quotes after a free inspection." },
                { icon: <Clock className="size-5" />, title: "Same-day visit", text: "Fast doorstep inspection across the city." },
                { icon: <Sofa className="size-5" />, title: "In-house makers", text: "Our own seasoned craftsmen, start to finish." },
                { icon: <ShieldCheck className="size-5" />, title: "Warranty", text: "Workmanship you can rely on for years." },
              ].map((f) => (
                <div key={f.title} className="flex gap-3">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                    {f.icon}
                  </span>
                  <div>
                    <div className="font-medium">{f.title}</div>
                    <div className="text-sm text-primary-foreground/65">
                      {f.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SmartImage
              src="/images/site/about-workshop.webp"
              alt="Craftsmen at work in the Shanthi Sofa Works workshop"
              aspect="aspect-[4/3]"
              className="rounded-3xl ring-1 ring-primary-foreground/15"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>

      <Testimonials />

      {/* Trust badges */}
      <section className="border-y border-border bg-secondary/30 py-10">
        <div className="container-tight flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-center">
          {trustBadges.map((b) => (
            <div key={b} className="flex items-center gap-2 text-sm font-medium">
              <ShieldCheck className="size-4 text-brand" />
              {b}
            </div>
          ))}
        </div>
      </section>

      <AreasServed />
      <CtaBand />
    </>
  )
}

function PillarCard({
  href,
  image,
  icon,
  kicker,
  title,
  blurb,
  cta,
}: {
  href: string
  image: string
  icon: React.ReactNode
  kicker: string
  title: string
  blurb: string
  cta: string
}) {
  return (
    <Reveal>
      <Link
        href={href}
        className="group relative block overflow-hidden rounded-3xl ring-1 ring-border"
      >
        <SmartImage
          src={image}
          alt={title}
          aspect="aspect-[4/3]"
          imgClassName="group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-7 text-background">
          <div className="flex items-center gap-2 text-sm font-medium text-background/80">
            <span className="flex size-9 items-center justify-center rounded-full bg-background/15 backdrop-blur">
              {icon}
            </span>
            {kicker}
          </div>
          <h3 className="heading mt-4 text-2xl md:text-3xl">{title}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-background/80">
            {blurb}
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
            {cta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}
