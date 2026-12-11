import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { JsonLd } from "@/components/site/json-ld"
import { breadcrumbSchema } from "@/lib/schema"

export type Crumb = { name: string; path: string }

/** Visible breadcrumb trail + matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <nav aria-label="Breadcrumb" className="container-tight pt-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? (
                  <span className="text-foreground">{c.name}</span>
                ) : (
                  <Link href={c.path} className="transition-colors hover:text-foreground">
                    {c.name}
                  </Link>
                )}
                {!last && <ChevronRight className="size-3" />}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
