import Image from "next/image"
import { cn } from "@/lib/utils"

const BLUR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Crect width='16' height='16' fill='%23ece7df'/%3E%3C/svg%3E"

type SmartImageProps = {
  src: string
  alt: string
  /** Tailwind aspect-ratio class, e.g. "aspect-[4/3]". Ignored when `fill` is false and width/height are set. */
  aspect?: string
  className?: string
  imgClassName?: string
  /** Load eagerly (above-the-fold hero). Defaults to lazy. */
  priority?: boolean
  sizes?: string
}

/**
 * Graceful, lightweight image: next/image with blur-up, no layout shift,
 * lazy by default. Swap the placeholder file for a real photo later — the
 * component and all call sites stay the same.
 */
export function SmartImage({
  src,
  alt,
  aspect = "aspect-[4/3]",
  className,
  imgClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: SmartImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-muted",
        aspect,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={BLUR}
        className={cn(
          "object-cover transition-transform duration-700 ease-out will-change-transform",
          imgClassName
        )}
      />
    </div>
  )
}
