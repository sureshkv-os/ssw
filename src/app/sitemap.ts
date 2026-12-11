import type { MetadataRoute } from "next"
import { site, nav } from "@/lib/site"
import { servicePages, areaPages, guides } from "@/lib/seo"

export const dynamic = "force-static"

// trailingSlash is on, so every canonical URL ends in "/".
const url = (path: string) => `${site.url}${path === "/" ? "/" : `${path}/`}`

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const core = nav.map((item) => ({
    url: url(item.href),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }))

  const services = servicePages.map((p) => ({
    url: url(`/${p.slug}`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }))

  const pricing = [
    {
      url: url("/sofa-repair-cost-bangalore"),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: url("/faq"),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
  ]

  const area = areaPages.map((p) => ({
    url: url(`/${p.slug}`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  const guidePages = guides.map((g) => ({
    url: url(`/guides/${g.slug}`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...core, ...services, ...pricing, ...area, ...guidePages]
}
