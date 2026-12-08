import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SmartImage } from "@/components/ui/smart-image"
import { Reveal } from "@/components/ui/reveal"

type PageHeroProps = {
  eyebrow: string
  title: string
  subtitle: string
  image?: string
  imageAlt?: string
  ctaLabel?: string
  ctaHref?: string
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  ctaLabel,
  ctaHref,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-secondary/30">
      <div className="container-tight grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="heading mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
          {ctaLabel && ctaHref && (
            <Button
              asChild
              className="mt-8 h-12 gap-2 px-6 text-base bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <Link href={ctaHref}>
                {ctaLabel} <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </Reveal>
        {image && (
          <Reveal delay={0.1}>
            <SmartImage
              src={image}
              alt={imageAlt ?? title}
              aspect="aspect-[3/2]"
              className="rounded-3xl shadow-xl shadow-foreground/5 ring-1 ring-border"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
        )}
      </div>
    </section>
  )
}
