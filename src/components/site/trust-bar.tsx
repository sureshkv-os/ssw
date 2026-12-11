const ITEMS = ["20+ Years", "2500+ Homes", "Free Inspection", "Workmanship Warranty"]

/** Slim trust strip: 20+ Years | 2500+ Homes | Free Inspection | Warranty. */
export function TrustBar() {
  return (
    <div className="border-y border-border bg-secondary/30">
      <div className="container-tight flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-4 text-sm font-medium text-muted-foreground sm:justify-between">
        {ITEMS.map((t) => (
          <span key={t} className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-brand" />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
