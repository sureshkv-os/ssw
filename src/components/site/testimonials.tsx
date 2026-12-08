import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Reveal } from "@/components/ui/reveal"
import { testimonials } from "@/lib/site"

export function Testimonials() {
  return (
    <section className="section bg-secondary/40">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Loved across Bangalore</span>
          <h2 className="heading mt-4 text-3xl md:text-4xl lg:text-5xl">
            2500+ homes, and counting
          </h2>
          <p className="mt-4 text-muted-foreground">
            A few words from customers who trusted us with their sofas.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <Card className="h-full border-border/70 bg-card">
                <CardContent className="flex h-full flex-col gap-4">
                  <div className="flex gap-0.5 text-brand">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-4 fill-current" />
                    ))}
                  </div>
                  <p className="flex-1 text-[0.95rem] leading-relaxed text-foreground/85">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="text-sm font-medium">{t.name}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
