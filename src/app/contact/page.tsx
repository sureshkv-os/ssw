import type { Metadata } from "next"
import { Phone, MessageCircle, Clock, MapPin, ShieldCheck } from "lucide-react"
import { Reveal } from "@/components/ui/reveal"
import { QuoteForm } from "@/components/site/quote-form"
import { AreasServed } from "@/components/site/areas-served"
import { site, telLink, waLink, trustBadges, pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Contact & Free Quote",
  description:
    "Request a free quote or doorstep inspection from Shanthi Sofa Works. Call or WhatsApp us, or send the form and we'll call you back.",
  path: "/contact/",
})

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/30">
        <div className="container-tight py-14 md:py-16">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Get in touch</span>
            <h1 className="heading mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Let&rsquo;s talk about your sofa
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              New build or restoration — tell us what you need and we&rsquo;ll
              get back to you fast with a free, no-obligation quote.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-tight grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Form */}
          <Reveal>
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-medium">
                Request a free quote
              </h2>
              <p className="mt-2 mb-6 text-sm text-muted-foreground">
                Fill this in and we&rsquo;ll call you back — or send it straight
                to our WhatsApp.
              </p>
              <QuoteForm />
            </div>
          </Reveal>

          {/* Contact details */}
          <Reveal delay={0.1} className="flex flex-col gap-4">
            <ContactRow
              icon={<Phone className="size-5" />}
              label="Call us"
              value={site.phoneDisplay}
              href={telLink}
            />
            <ContactRow
              icon={<MessageCircle className="size-5" />}
              label="WhatsApp"
              value="Chat with us now"
              href={waLink("Hi Shanthi Sofa Works, I'd like a free quote.")}
              external
            />
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                <Clock className="size-5" />
              </span>
              <div>
                <div className="text-sm text-muted-foreground">Working hours</div>
                <div className="font-medium">{site.hours}</div>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                <MapPin className="size-5" />
              </span>
              <div>
                <div className="text-sm text-muted-foreground">Service area</div>
                <div className="font-medium">All of Bangalore</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  Doorstep inspection · same-day available
                </div>
              </div>
            </div>

            <div className="mt-2 rounded-2xl bg-primary p-6 text-primary-foreground">
              <div className="grid gap-3">
                {trustBadges.map((b) => (
                  <div key={b} className="flex items-center gap-2.5 text-sm">
                    <ShieldCheck className="size-4 text-brand" />
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <AreasServed />
    </>
  )
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-brand"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
        {icon}
      </span>
      <div>
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className="font-medium group-hover:text-brand">{value}</div>
      </div>
    </a>
  )
}
