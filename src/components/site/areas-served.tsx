import { MapPin } from "lucide-react"
import { Reveal } from "@/components/ui/reveal"
import { SmartImage } from "@/components/ui/smart-image"
import { areas } from "@/lib/site"

export function AreasServed() {
  return (
    <section className="section">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">
            <MapPin className="size-3.5" /> Across the city
          </span>
          <h2 className="heading mt-4 text-3xl md:text-4xl lg:text-5xl">
            Serving all of Bangalore
          </h2>
          <p className="mt-4 text-muted-foreground">
            Same-day doorstep inspection in these neighbourhoods and everywhere
            in between.
          </p>
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap justify-center gap-2.5">
          {areas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-brand hover:text-foreground"
            >
              {area}
            </span>
          ))}
        </Reveal>

        <Reveal className="mt-12">
          <SmartImage
            src="/areas-we-serve.webp"
            alt="Map of Bangalore showing the neighbourhoods Shanthi Sofa Works serves, with a pin on each locality"
            aspect="aspect-[16/9]"
            className="rounded-3xl ring-1 ring-border shadow-sm"
            sizes="(max-width: 1024px) 100vw, 1152px"
          />
        </Reveal>
      </div>
    </section>
  )
}
