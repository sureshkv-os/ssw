# 30-60-90 day publishing & SEO calendar

The site now ships with 6 service pages, 6 area pages, a pricing guide, a 20-Q
FAQ, 3 guides, schema, llms.txt and a sitemap. This plan gets them **indexed,
ranking and converting**. Items marked 🔧 are code/content; the rest are
marketing actions the owner/agency does.

## Days 0–30 — Foundation & indexing
**Goal: get everything indexed and the local profile live.**
- [ ] 🔧 Deploy the new pages to production.
- [ ] Set `NEXT_PUBLIC_GA_ID` (GA4 measurement ID) in the build environment.
- [ ] Verify the site in **Google Search Console** (DNS or HTML tag).
- [ ] Submit `https://shanthisofaworks.com/sitemap.xml` in GSC → Sitemaps.
- [ ] Use GSC "URL Inspection → Request indexing" for the homepage + 6 service pages.
- [ ] Claim & fully complete the **Google Business Profile** (see GBP checklist).
- [ ] Upload the first 15–20 GBP photos (before/after + workshop + team).
- [ ] Add real ₹ ranges to the price guide (`src/lib/seo.ts` → `priceGuide`). 🔧
- [ ] Start asking every completed-job customer for a review (templates provided).
- [ ] 🔧 Replace the placeholder OG image (`public/og.jpg`) with a real hero photo.
- [ ] 🔧 Confirm founding year (2007 vs 2004) and fix everywhere if needed.

## Days 31–60 — Content depth & local signals
**Goal: make the thin pages strong and start earning local relevance.**
- [ ] 🔧 Add genuinely local content to each **area page** (`areaPages[].localNote`
      and a paragraph or two): real jobs done there, nearby landmarks, apartment
      complexes served. This is what separates them from doorway pages.
- [ ] 🔧 Add 2–3 real before/after photos **per service** with descriptive
      filenames (`sofa-repair-koramangala-before.webp`).
- [ ] Publish 1 GBP post/week (before/after, tip, or a guide link).
- [ ] Get to 10+ new Google reviews mentioning service + area.
- [ ] Build citations: Justdial, Sulekha, IndiaMART, Facebook — identical NAP.
- [ ] 🔧 (Optional) Add the next batch of area pages (Whitefield done → Marathahalli,
      Bellandur, BTM, Electronic City) **only** once each has unique local copy.
- [ ] Check GSC "Pages" report: confirm service/area pages are indexed, fix any
      "Crawled – not indexed" by strengthening thin content.

## Days 61–90 — Authority, conversion & iteration
**Goal: climb the local pack and improve conversion.**
- [ ] 🔧 Expand the 3 guides and add 1–2 more (e.g. "How to stop a sofa sagging",
      "Recliner not working — common fixes").
- [ ] Review GA4 + GSC: which pages/queries convert? Double down on winners.
- [ ] 🔧 Add schema `aggregateRating` + real `reviewRating` once you have verified
      Google ratings (`src/lib/schema.ts`) — do NOT fabricate numbers.
- [ ] Reach 25+ reviews; keep replying to all within 48h.
- [ ] Earn 2–3 local backlinks (interior designers, apartment associations,
      local directories, a press mention).
- [ ] A/B the main CTA ("Send 2 photos on WhatsApp") placement on mobile.
- [ ] Re-inspect Core Web Vitals in GSC; keep LCP under ~2.5s on mobile.

## Ongoing (monthly)
- Weekly GBP post + answer new Q&A.
- Steady flow of review requests after each job.
- Refresh/expand one page or guide per month with new photos and detail.
- Watch GSC queries for new "near me / area" terms people actually search.
