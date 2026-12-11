import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PageHero } from "@/components/site/page-hero"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { FaqSection } from "@/components/site/landing"
import { CtaBand } from "@/components/site/cta-band"
import { ogImage, site } from "@/lib/site"
import { guides, guideBySlug } from "@/lib/seo"

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const g = guideBySlug[slug]
  if (!g) return {}
  return {
    title: { absolute: g.title },
    description: g.metaDescription,
    alternates: { canonical: `/guides/${slug}/` },
    openGraph: {
      title: g.title,
      description: g.metaDescription,
      url: `/guides/${slug}/`,
      images: [ogImage],
    },
  }
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const g = guideBySlug[slug]
  if (!g) notFound()

  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Guides", path: `/guides/${slug}/` },
          { name: g.h1, path: `/guides/${slug}/` },
        ]}
      />
      <PageHero eyebrow={g.eyebrow} title={g.h1} subtitle={g.intro[0]} />

      <section className="section">
        <div className="container-tight max-w-3xl">
          {/* Short, citable bottom line up top for answer engines. */}
          <div className="rounded-2xl border border-brand/30 bg-brand/5 p-6">
            <p className="eyebrow">The short answer</p>
            <p className="mt-2 font-medium leading-relaxed text-foreground">
              {g.verdict}
            </p>
          </div>

          {g.sections.map((s) => (
            <div key={s.heading} className="mt-10">
              <h2 className="heading text-2xl">{s.heading}</h2>
              <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
                {s.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          ))}

          {g.table && (
            <div className="mt-12">
              <h2 className="heading text-2xl">{g.table.caption}</h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-secondary/50 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      {g.table.head.map((h) => (
                        <th key={h} className="px-4 py-3 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {g.table.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={
                              ci === 0
                                ? "px-4 py-3 font-medium"
                                : "px-4 py-3 text-muted-foreground"
                            }
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      <FaqSection items={g.faqs} />
      <CtaBand
        title="Not sure what your sofa needs?"
        subtitle={`Book a free doorstep inspection anywhere in ${site.city}. We'll tell you honestly what's worth doing — and what isn't.`}
      />
    </>
  )
}
