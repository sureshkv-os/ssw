"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, Phone } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { nav, site, telLink } from "@/lib/site"

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/70 bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-background/0"
      )}
    >
      <div className="container-tight flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="group flex items-center gap-2.5">
          <Image
            src="/ssw-logo.webp"
            alt="Shanthi Sofa Works"
            width={253}
            height={160}
            priority
            className="h-10 w-auto"
          />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-base font-medium tracking-tight">
              Shanthi Sofa Works
            </span>
            <span className="text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground">
              Bangalore · since 2004
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute inset-x-3.5 -bottom-px h-px bg-brand" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            className="hidden h-10 gap-2 sm:inline-flex"
          >
            <a href={telLink}>
              <Phone className="size-4" />
              <span className="hidden xl:inline">{site.phoneDisplay}</span>
              <span className="xl:hidden">Call</span>
            </a>
          </Button>
          <Button
            asChild
            className="hidden h-10 px-5 md:inline-flex bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <Link href="/contact">Get a free quote</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon-lg" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm">
              <SheetHeader>
                <SheetTitle className="font-heading text-xl">
                  Shanthi Sofa Works
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-2 flex flex-col px-4">
                {nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "border-b border-border/60 py-4 text-lg font-medium transition-colors",
                        isActive(item.href)
                          ? "text-brand"
                          : "text-foreground hover:text-brand"
                      )}
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 p-4">
                <Button
                  asChild
                  className="h-11 bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  <Link href="/contact" onClick={() => setOpen(false)}>
                    Get a free quote
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11 gap-2">
                  <a href={telLink}>
                    <Phone className="size-4" />
                    {site.phoneDisplay}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
