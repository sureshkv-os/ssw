import Link from "next/link"
import { Phone, MessageCircle, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { JsonLd } from "@/components/site/json-ld"
import { SectionHeading } from "@/components/site/section-heading"
import { faqPageSchema } from "@/lib/schema"
import { site, telLink, waLink } from "@/lib/site"
import { bookingSteps, priceGuide, PRICE_NOTE, type PriceRow } from "@/lib/seo"

/** Bulleted "What we fix / make" list. */
export function WhatList({
  heading,
  items,
}: {
  heading: string
  items: string[]
}) {
  return (
    <div>
      <h2 className="heading text-2xl md:text-3xl">{heading}</h2>
      <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
            <Check className="mt-0.5 size-4 shrink-0 text-brand" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The standard 5-step "how it works". */
export function BookingSteps() {
  return (
    <div>
      <h2 className="heading text-2xl md:text-3xl">How it works</h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {bookingSteps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="font-heading text-2xl text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-sm font-semibold">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {s.body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Price guide table. Rows filter the master guide by service name. */
export function PriceTable({ only }: { only?: string[] }) {
  const rows: PriceRow[] = only
    ? priceGuide.filter((r) => only.includes(r.service))
    : priceGuide
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Service</th>
              <th className="px-4 py-3 font-medium">From</th>
              <th className="px-4 py-3 font-medium">Typical range</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Warranty</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r.service}>
                <td className="px-4 py-3 font-medium">{r.service}</td>
                <td className="px-4 py-3">{r.from}</td>
                <td className="px-4 py-3 text-muted-foreground">{r.typical}</td>
                <td className="px-4 py-3 text-muted-foreground">{r.time}</td>
                <td className="px-4 py-3 text-muted-foreground">{r.warranty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {PRICE_NOTE} Final price depends on the size of the sofa, the fabric or
        leather chosen, and the extent of the damage — confirmed in writing after
        your free inspection.
      </p>
    </div>
  )
}

/** The primary WhatsApp-first conversion block. */
export function PhotoCta() {
  const message =
    "Hi Shanthi Sofa Works, I'd like a quick quote. I'll send 2 photos of my sofa."
  return (
    <section className="section">
      <div className="container-tight">
        <Reveal className="rounded-3xl bg-primary px-6 py-12 text-primary-foreground md:px-14 md:py-16">
          <h2 className="heading text-2xl md:text-3xl lg:text-4xl">
            Send 2 photos on WhatsApp for a quick quote
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
            One wide shot of the sofa and one close-up of the problem. We reply
            with a ballpark and arrange a free doorstep inspection — usually the
            same day, during working hours ({site.hours}).
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 gap-2 px-6 text-base bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <a href={waLink(message)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                Send photos for a quick quote
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 gap-2 px-6 text-base border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href={telLink}>
                <Phone className="size-4" />
                {site.phoneDisplay}
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 px-6 text-base border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link href="/contact">Request a quote online</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** FAQ accordion + FAQPage JSON-LD. Accepts items with q + a. */
export function FaqSection({
  items,
  title = "Questions, answered",
  subtitle = "Still unsure? Call or WhatsApp us — we're happy to help.",
}: {
  items: { q: string; a: string }[]
  title?: string
  subtitle?: string
}) {
  return (
    <section className="section">
      <JsonLd data={faqPageSchema(items)} />
      <div className="container-tight grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Good to know"
          title={title}
          subtitle={subtitle}
          className="max-w-none"
        />
        <Reveal>
          <Accordion type="single" collapsible className="w-full">
            {items.map((f, i) => (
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
  )
}
