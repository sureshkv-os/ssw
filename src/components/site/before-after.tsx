"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Comparison,
  ComparisonItem,
  ComparisonHandle,
} from "@/components/ui/comparison"

type Pair = { id: string; before: string; after: string }

export function BeforeAfter({ items }: { items: Pair[] }) {
  return (
    <Carousel
      // watchDrag off so dragging the comparison handle doesn't swipe slides.
      opts={{ loop: true, watchDrag: false }}
      className="mx-auto w-full max-w-2xl"
    >
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={item.id}>
            <div className="overflow-hidden rounded-3xl bg-card ring-1 ring-border">
              <Comparison className="aspect-[4/3] w-full">
                <ComparisonItem position="start">
                  <Image
                    src={item.before}
                    alt="Sofa before restoration"
                    fill
                    draggable={false}
                    sizes="(max-width: 768px) 100vw, 672px"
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
                    sizes="(max-width: 768px) 100vw, 672px"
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
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-8 flex items-center justify-center gap-3">
        <CarouselPrevious className="static translate-y-0" />
        <CarouselNext className="static translate-y-0" />
      </div>
    </Carousel>
  )
}
