/**
 * Renders a JSON-LD <script> tag. Pass any schema object (or array of objects).
 * Server component — safe to drop into any page or layout.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
