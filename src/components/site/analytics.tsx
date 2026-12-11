import Script from "next/script"

/**
 * Google Analytics 4. Renders nothing until you set NEXT_PUBLIC_GA_ID to your
 * measurement ID (e.g. G-XXXXXXXXXX) — in .env.local for dev and in the build
 * environment (GitHub Actions secret) for production. No ID = no tracking.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID
  if (!id) return null
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  )
}
