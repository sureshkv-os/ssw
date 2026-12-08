"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { SmartImage } from "@/components/ui/smart-image"

type GalleryProps = {
  images: { src: string; alt: string }[]
}

export function Gallery({ images }: GalleryProps) {
  return (
    <Carousel opts={{ align: "start", loop: true }} className="w-full">
      <CarouselContent className="-ml-4">
        {images.map((img) => (
          <CarouselItem
            key={img.src}
            className="pl-4 sm:basis-1/2 lg:basis-1/3"
          >
            <SmartImage
              src={img.src}
              alt={img.alt}
              aspect="aspect-[4/3]"
              className="rounded-2xl ring-1 ring-border"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-8 flex justify-center gap-3">
        <CarouselPrevious className="static translate-y-0" />
        <CarouselNext className="static translate-y-0" />
      </div>
    </Carousel>
  )
}
