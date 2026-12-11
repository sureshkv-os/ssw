// Generates static redirect stubs for the old WordPress URLs that changed in
// the relaunch, so their search ranking transfers to the new pages instead of
// dying as 404s. Runs AFTER `next build` (see package.json) and writes into
// out/<old-path>/index.html. GitHub Pages can't do real 301s, so each stub uses
// rel=canonical + an instant meta/JS redirect — which Google follows and treats
// as a soft redirect, consolidating the old URL's signal onto the target.
//
// Only list URLs whose slug CHANGED. URLs whose slug is unchanged (e.g.
// /recliner-repair-bangalore/) are served as real pages and must NOT appear here.
import { mkdir, writeFile } from "node:fs/promises"
import { join, dirname } from "node:path"

const SITE = "https://shanthisofaworks.com"
const OUT = "out"

// old path (served with trailing slash)  ->  new path
export const redirects = {
  // Location pages
  "/sofa-repair-in-hsr-layout-bangalore/": "/sofa-repair-hsr-layout/",
  "/sofa-repair-in-jayanagar-bangalore/": "/sofa-repair-jayanagar/",
  "/sofa-repair-in-sarjapur-road-bangalore/": "/sofa-repair-sarjapur-road/",
  "/sofa-repair-in-marathahalli/": "/sofa-repair-marathahalli/",
  "/sofa-repair-in-electronic-city-bangalore/": "/sofa-repair-electronic-city/",
  "/sofa-repair-in-whitefield/": "/sofa-repair-whitefield/",
  "/sofa-repair-in-hebbal-bangalore/": "/sofa-repair-hebbal/",
  "/sofa-repair-in-koramangala-bangalore/": "/sofa-repair-koramangala/",
  "/sofa-repair-in-koramangala/": "/sofa-repair-koramangala/",
  "/sofa-repair-in-btm-layout-bangalore/": "/sofa-repair-btm-layout/",
  "/sofa-repair-in-indiranagar-bangalore/": "/sofa-repair-indiranagar/",
  "/sofa-repair-in-yelahanka/": "/sofa-repair-yelahanka/",

  // Recliner variants
  "/recliner-mechanism-repair-bangalore/": "/recliner-repair-bangalore/",
  "/recliner-motor-repair-bangalore/": "/recliner-repair-bangalore/",
  "/recliner-repair-bangalore-2/": "/recliner-repair-bangalore/",
  "/recliner-repair-bangalore-3/": "/recliner-repair-bangalore/",
  "/power-recliner-repair-bangalore/": "/recliner-repair-bangalore/",
  "/electric-recliner-repair-bangalore/": "/recliner-repair-bangalore/",
  "/recliner-footrest-repair-bangalore/": "/recliner-repair-bangalore/",
  "/recliner-sofa-repair-at-home/": "/recliner-repair-bangalore/",
  "/recliner-repair-in-bangalore-expert-service-for-all-recliner-sofasz/": "/recliner-repair-bangalore/",
  "/most-common-recliner-problems/": "/recliner-repair-bangalore/",
  "/common-recliner-problems/": "/recliner-repair-bangalore/",

  // Foam / cushion
  "/sofa-foam-replacement-bangalore-summer/": "/cushion-foam-replacement-bangalore/",
  "/foam-replacement-bangalore/": "/cushion-foam-replacement-bangalore/",
  "/sofa-cushion-repair-bangalore/": "/cushion-foam-replacement-bangalore/",
  "/sofa-foam-replacement-bangalore-2/": "/cushion-foam-replacement-bangalore/",

  // Upholstery
  "/sofa-upholstery-services-bangalore/": "/sofa-upholstery-bangalore/",
  "/premium-sofa-upholstery-bangalore/": "/sofa-upholstery-bangalore/",
  "/leather-for-sofa-upholstery-bangalore/": "/sofa-upholstery-bangalore/",
  "/sofa-fabric-replacement-explained/": "/sofa-upholstery-bangalore/",

  // Leather
  "/premium-pure-leather-sofa-repair-bangalore/": "/leather-sofa-repair-bangalore/",
  "/cracked-leather-sofa-repair-bangalore/": "/leather-sofa-repair-bangalore/",
  "/how-leather-sofas-age-over-time/": "/leather-sofa-repair-bangalore/",

  // Manufacturing
  "/custom-furniture-bangalore/": "/custom-sofa-manufacturing-bangalore/",
  "/sofa-manufacturing-bangalore/": "/custom-sofa-manufacturing-bangalore/",

  // Pricing
  "/sofa-repair-cost-bangalore-2026/": "/sofa-repair-cost-bangalore/",

  // General sofa repair
  "/affordable-sofa-repair-bangalore/": "/sofa-repair-bangalore/",
  "/sofa-spring-repair-bangalore/": "/sofa-repair-bangalore/",
  "/sofa-repair-bangalore-areas-we-serve/": "/sofa-repair-bangalore/",
  "/sofa-repair-near-me-bangalore-2/": "/sofa-repair-bangalore/",
  "/sofa-repair-services-in-bangalore/": "/services/",
  "/sofa-repair-bangalore-sinking-sofa-fix/": "/sofa-repair-bangalore/",
  "/same-day-sofa-repair-bangalore/": "/sofa-repair-bangalore/",
  "/trusted-affordable-sofa-repair-bangalore/": "/sofa-repair-bangalore/",
  "/sofa-cleaning-polishing-bangalore/": "/services/",

  // Guides / blog / informational
  "/fabric-sofa-vs-leather-sofa-maintenance-guide/": "/guides/leather-vs-fabric-reupholstery/",
  "/best-upholstery-fabrics-for-bangalore-weather/": "/guides/leather-vs-fabric-reupholstery/",
  "/sofa-repair-vs-new-sofa/": "/guides/repair-vs-replace-sofa/",
  "/sofa-repair-best-investment-for-furniture/": "/guides/repair-vs-replace-sofa/",
  "/sofa-restoration-guide/": "/services/",
  "/restore-your-old-sofa-like-new/": "/services/",
  "/sofa-repair-checklist-before-booking-service/": "/faq/",
  "/what-happens-during-a-sofa-repair-service/": "/sofa-repair-bangalore/",
  "/signs-your-sofa-needs-immediate-repair/": "/sofa-repair-bangalore/",
  "/signs-your-sofa-needs-immediate-repair-2/": "/sofa-repair-bangalore/",
  "/common-sofa-problems-and-their-solutions/": "/sofa-repair-bangalore/",
  "/top-reasons-sofas-get-damaged-in-bangalore-homes/": "/sofa-repair-bangalore/",
  "/sofa-repair-growing-popularity/": "/sofa-repair-bangalore/",
  "/blog/": "/faq/",
  "/blog/page/3/": "/faq/",
  "/category/blog/page/3/": "/faq/",

  // Contact / about / brand
  "/about-sofa-repair-bangalore/": "/about/",
  "/sofa-repair-bangalore-contact-shanthi-sofa/": "/contact/",
  "/shanthi-sofa-works-trusted-sofa-repair-upholstery-services-across-bangalore/": "/",
}

const stub = (to) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moved — Shanthi Sofa Works</title>
<link rel="canonical" href="${SITE}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)})</script>
</head>
<body><p>This page has moved. <a href="${to}">Continue to Shanthi Sofa Works &rarr;</a></p></body>
</html>
`

let count = 0
for (const [from, to] of Object.entries(redirects)) {
  const file = join(OUT, from.replace(/^\//, ""), "index.html")
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, stub(to), "utf8")
  count++
}
console.log(`Wrote ${count} redirect stubs into ${OUT}/`)
