import Link from "next/link"
import Image from "next/image"
import { Phone, MessageCircle, MapPin } from "lucide-react"
import { nav, site, telLink, waLink, areas } from "@/lib/site"
import { servicePages, areaPages } from "@/lib/seo"

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.54-1.5H17V4.6c-.3 0-1.3-.1-2.46-.1-2.43 0-4.1 1.49-4.1 4.22v2.18H7.7V14h2.74v8h3.06Z" />
    </svg>
  )
}
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}
function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.76-1.77C19.26 5.1 12 5.1 12 5.1s-7.26 0-9.08.43A2.5 2.5 0 0 0 1.16 7.3C.76 8.8.76 12 .76 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.76 1.77c1.82.43 9.08.43 9.08.43s7.26 0 9.08-.43a2.5 2.5 0 0 0 1.76-1.77C23 15.2 23 12 23 12ZM9.75 15.3V8.7L15.5 12l-5.75 3.3Z" />
    </svg>
  )
}

const YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container-tight py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Image
                src="/ssw-logo.webp"
                alt="Shanthi Sofa Works"
                width={253}
                height={160}
                className="h-10 w-auto"
              />
              <span className="font-heading text-lg font-medium tracking-tight">
                Shanthi Sofa Works
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Handcrafted custom sofas and expert repair & restoration, made in
              Bangalore for over twenty years by {site.founder} and team.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialLink href={site.socials.facebook} label="Facebook">
                <FacebookIcon className="size-4" />
              </SocialLink>
              <SocialLink href={site.socials.instagram} label="Instagram">
                <InstagramIcon className="size-4" />
              </SocialLink>
              <SocialLink href={site.socials.youtube} label="YouTube">
                <YoutubeIcon className="size-4" />
              </SocialLink>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/sofa-repair-cost-bangalore/" className="transition-colors hover:text-foreground">
                  Price guide
                </Link>
              </li>
              <li>
                <Link href="/faq/" className="transition-colors hover:text-foreground">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium">Services</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {servicePages.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}/`} className="transition-colors hover:text-foreground">
                    {s.service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <span className="inline-flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>{site.address.full}</span>
                </span>
              </li>
              <li>
                <a href={telLink} className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                  <Phone className="size-4 text-brand" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={waLink("Hi Shanthi Sofa Works, I'd like a quote.")} className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                  <MessageCircle className="size-4 text-brand" />
                  WhatsApp us
                </a>
              </li>
              <li>{site.hours}</li>
              <li className="pt-1 text-xs">GST: {site.gst}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/70 pt-8">
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Sofa repair near you
          </p>
          <p className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-sm leading-relaxed text-muted-foreground">
            {areaPages.map((a) => (
              <Link
                key={a.slug}
                href={`/${a.slug}/`}
                className="transition-colors hover:text-foreground"
              >
                {a.area}
              </Link>
            ))}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Also serving: {areas.filter((x) => !areaPages.some((a) => a.area === x)).join(" · ")}
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {YEAR} {site.name}. All rights reserved.
          </p>
          <p>Crafted in Bangalore.</p>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand hover:text-brand"
    >
      {children}
    </a>
  )
}
