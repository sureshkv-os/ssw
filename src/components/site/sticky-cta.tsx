import { Phone, MessageCircle } from "lucide-react"
import { site, telLink, waLink } from "@/lib/site"

const WA_MESSAGE =
  "Hi Shanthi Sofa Works, I'd like a quick quote. I'll send 2 photos of my sofa."

/**
 * Fixed Call + WhatsApp bar, shown on mobile only (hidden on md+ where the
 * header CTAs are visible). Lives in the root layout so it appears site-wide.
 */
export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-border bg-background/95 backdrop-blur-md md:hidden">
      <a
        href={telLink}
        className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-medium text-foreground"
      >
        <Phone className="size-4 text-brand" />
        Call now
      </a>
      <a
        href={waLink(WA_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-[1.4] items-center justify-center gap-2 bg-brand py-3.5 text-sm font-semibold text-brand-foreground"
        aria-label={`WhatsApp ${site.phoneDisplay} and send photos for a quick quote`}
      >
        <MessageCircle className="size-4" />
        Send photos on WhatsApp
      </a>
    </div>
  )
}
