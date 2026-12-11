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
gtag('config', '${id}');
// Track Call + WhatsApp clicks site-wide via one delegated listener, so every
// tel:/wa.me link counts as a lead without touching each button.
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a') : null;
  if (!a) return;
  var href = a.getAttribute('href') || '';
  if (href.indexOf('tel:') === 0) {
    gtag('event', 'contact_call', { transport_type: 'beacon', link_location: a.getAttribute('aria-label') || document.title });
  } else if (href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
    gtag('event', 'contact_whatsapp', { transport_type: 'beacon', link_location: a.getAttribute('aria-label') || document.title });
  }
});`}
      </Script>
    </>
  )
}
