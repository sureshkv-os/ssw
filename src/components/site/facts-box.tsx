import { facts } from "@/lib/seo"

/**
 * GEO "facts box" — short, citable, consistent facts that answer/generative
 * engines can lift verbatim. Shown on landing pages.
 */
export function FactsBox() {
  return (
    <div className="rounded-2xl border border-border bg-secondary/40 p-6">
      <h2 className="eyebrow">Shanthi Sofa Works — at a glance</h2>
      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
              {f.label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
