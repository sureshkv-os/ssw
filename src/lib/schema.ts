// ---------------------------------------------------------------------------
// Schema.org JSON-LD builders.
//
// One source of truth for structured data so NAP, hours and social profiles
// stay consistent across LocalBusiness, Service, FAQPage and BreadcrumbList.
// Reviews are emitted ONLY from genuine testimonials (no invented reviews, and
// no numeric ratings are fabricated — add real ratings when you have them).
// ---------------------------------------------------------------------------

import { site, ogImage, testimonials } from "@/lib/site"

export const businessId = `${site.url}/#business`

const openingHours = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  opens: "09:00",
  closes: "20:00",
}

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
}

/** The core LocalBusiness (FurnitureStore) node. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "@id": businessId,
    name: site.name,
    alternateName: "Shanthi Sofas And Furniture Works",
    description: site.description,
    url: site.url,
    telephone: site.phone,
    image: `${site.url}${ogImage.url}`,
    logo: `${site.url}/ssw-logo.webp`,
    priceRange: "$$",
    currenciesAccepted: "INR",
    foundingDate: String(site.founded),
    founder: { "@type": "Person", name: site.founder },
    areaServed: { "@type": "City", name: "Bangalore" },
    address: postalAddress,
    openingHoursSpecification: openingHours,
    sameAs: Object.values(site.socials),
    // Genuine testimonials only. No reviewRating is set because we do not have a
    // verified per-review star rating — add it here once confirmed.
    review: testimonials.map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.name },
      reviewBody: t.quote,
    })),
  }
}

/** A single Service offered by the business, provided by the LocalBusiness node. */
export function serviceSchema(opts: {
  name: string
  description: string
  url: string
  areaName?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.name,
    provider: { "@type": "FurnitureStore", "@id": businessId, name: site.name },
    areaServed: { "@type": "City", name: opts.areaName ?? "Bangalore" },
  }
}

/** FAQPage from a list of question/answer pairs. */
export function faqPageSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}

/** BreadcrumbList from ordered {name, path} crumbs (path relative to site root). */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.path}`,
    })),
  }
}
