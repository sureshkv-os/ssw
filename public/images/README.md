# Images

Image assets are grouped by purpose:

- **`site/`** — hero, pillar, category, service and about photos used across the
  pages (referenced from `src/lib/site.ts` and the page components).
- **`gallery/`** — "Recently crafted" carousel photos (`gallery_1.webp` …).
- **`before/`** — before shots for the before/after comparison; each
  `before_N` is paired with its finished shot `gallery_N`.
- Root `public/` holds `ssw-logo.webp`, `ssw-logo.ico` (favicon) and
  `areas-we-serve.webp` (coverage map).

All images are pre-sized **WebP**. To swap one, drop a replacement with the same
filename (and re-run a WebP conversion if you have a raw PNG/JPEG — see
`scripts/to-webp.mjs`). `next/image` handles responsive loading.

Recommended specs:

- **Heroes** (`hero-*`, `about-workshop`): landscape ~1600×1066 (3:2).
- **Cards** (furniture / services / gallery): landscape ~1200×900 (4:3).
- **Before / after**: same 4:3 framing so the comparison lines up.
