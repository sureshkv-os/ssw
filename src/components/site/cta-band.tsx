import Link from "next/link"
import { Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/ui/reveal"
import { site, telLink, waLink } from "@/lib/site"

type CtaBandProps = {
  title?: string
  subtitle?: string
}

export function CtaBand({
  title = "Let's bring your sofa to life",
  subtitle = "Free doorstep inspection, an honest quote, and craftsmanship you can feel. Reach out today.",
}: CtaBandProps) {
  return (
    <section className="section">
      <div className="container-tight">
        <Reveal className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-primary-foreground md:px-16 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-brand/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-brand/10 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <h2 className="heading text-3xl md:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-primary-foreground/75 md:text-lg">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 px-6 text-base bg-brand text-brand-foreground hover:bg-brand/90"
              >
                <Link href="/contact">Request a free quote</Link>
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
                className="h-12 gap-2 px-6 text-base border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <a href={waLink("Hi Shanthi Sofa Works, I'd like a free quote.")}>
                  <MessageCircle className="size-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
