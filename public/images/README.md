# Images

All on-site images currently use **labeled SVG placeholders** in
`placeholders/`. To use your real photos, drop a file with the **same base
name** into this folder and update the path (or simply overwrite the SVG with a
`.jpg`/`.webp` of the same name and change the extension in `src/lib/site.ts` /
the page that references it).

Recommended real-photo specs:

- **Heroes** (`hero-*`, `*-workshop`): landscape, ~1600×1066 (3:2), ≤300 KB.
- **Cards / categories / services / gallery**: landscape, ~1200×900 (4:3), ≤200 KB.
- **Before / after**: same framing & 4:3 so the pair lines up.
- Export as **WebP or optimized JPG**. `next/image` handles responsive sizes.

## Expected images

### Heroes & features
- `hero-home` — homepage hero (a beautiful finished living room)
- `hero-furniture` — new-furniture page hero (showroom / finished sofa)
- `hero-services` — repair page hero (craftsman at work)
- `pillar-furniture`, `pillar-repair` — the two home-page pillar cards
- `about-workshop` — workshop / team at work
- `about-founder` — portrait of Vicky Anand

### Furniture categories (`furniture-*`)
`l-shape`, `sectional`, `leather`, `fabric`, `wooden`, `modular`, `office`, `luxury`

### Services (`service-*`)
`repair`, `upholstery`, `recliner`, `leather`, `cleaning`, `foam`

### Gallery
`gallery-1` … `gallery-6`

### Before / after (pairs)
`before-1`/`after-1` (Whitefield), `before-2`/`after-2` (Indiranagar),
`before-3`/`after-3` (HSR Layout), `before-4`/`after-4` (Electronic City)

> Regenerate placeholders any time with `node scripts/gen-placeholders.mjs`.
