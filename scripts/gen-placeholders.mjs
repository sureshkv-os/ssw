import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "public", "images", "placeholders");
mkdirSync(outDir, { recursive: true });

const sofaGlyph = (cx, cy, scale, color, opacity) => `
  <g transform="translate(${cx - 32 * scale} ${cy - 20 * scale}) scale(${scale})"
     stroke="${color}" stroke-opacity="${opacity}" stroke-width="1.6" fill="none"
     stroke-linecap="round" stroke-linejoin="round">
    <rect x="6" y="10" width="52" height="16" rx="4"/>
    <rect x="1" y="16" width="11" height="18" rx="3"/>
    <rect x="52" y="16" width="11" height="18" rx="3"/>
    <rect x="10" y="20" width="44" height="12" rx="3"/>
    <line x1="32" y1="20" x2="32" y2="32"/>
    <line x1="9" y1="34" x2="9" y2="38"/>
    <line x1="55" y1="34" x2="55" y2="38"/>
  </g>`;

function svg({ w, h, label, tag }) {
  const cx = w / 2;
  const ink = "#2a2520";
  const brand = "#b08a51";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f4eee4"/>
      <stop offset="1" stop-color="#e6dccb"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect x="24" y="24" width="${w - 48}" height="${h - 48}" rx="18" fill="none" stroke="${brand}" stroke-opacity="0.25" stroke-width="1.5"/>
  ${sofaGlyph(cx, h * 0.42, Math.min(w, h) / 150, brand, 0.55)}
  <text x="${cx}" y="${h * 0.64}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.round(Math.min(w, h) / 13)}" fill="${ink}" fill-opacity="0.85">${label}</text>
  <text x="${cx}" y="${h * 0.72}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(Math.min(w, h) / 34)}" letter-spacing="3" fill="${brand}">${tag.toUpperCase()}</text>
  <text x="${cx}" y="${h - 34}" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" letter-spacing="2" fill="${ink}" fill-opacity="0.4">SHANTHI SOFA WORKS · IMAGE PLACEHOLDER · ${w}×${h}</text>
</svg>`;
}

// name -> { label, tag, aspect }  (aspect: "43" | "32" | "11")
const items = {
  // Heroes / features (wide)
  "hero-home": { label: "Handcrafted Living", tag: "Hero", a: "32" },
  "hero-furniture": { label: "New Sofas & Furniture", tag: "Showroom", a: "32" },
  "hero-services": { label: "Repair & Restoration", tag: "Workshop", a: "32" },
  "pillar-furniture": { label: "New Furniture", tag: "Made to order", a: "43" },
  "pillar-repair": { label: "Repair & Restoration", tag: "Like new again", a: "43" },
  "about-workshop": { label: "Our Workshop", tag: "Since 2004", a: "32" },
  "about-founder": { label: "Vicky Anand", tag: "Founder", a: "43" },
  // Furniture categories
  "furniture-l-shape": { label: "L-Shape Sofa", tag: "Furniture", a: "43" },
  "furniture-sectional": { label: "Sectional Sofa", tag: "Furniture", a: "43" },
  "furniture-leather": { label: "Leather Sofa", tag: "Furniture", a: "43" },
  "furniture-fabric": { label: "Fabric Sofa", tag: "Furniture", a: "43" },
  "furniture-wooden": { label: "Wooden Sofa", tag: "Furniture", a: "43" },
  "furniture-modular": { label: "Modular Seating", tag: "Furniture", a: "43" },
  "furniture-office": { label: "Office & Lounge", tag: "Furniture", a: "43" },
  "furniture-luxury": { label: "Luxury & Bespoke", tag: "Furniture", a: "43" },
  // Services
  "service-repair": { label: "Sofa Repair", tag: "Service", a: "43" },
  "service-upholstery": { label: "Reupholstery", tag: "Service", a: "43" },
  "service-recliner": { label: "Recliner Repair", tag: "Service", a: "43" },
  "service-leather": { label: "Leather Restoration", tag: "Service", a: "43" },
  "service-cleaning": { label: "Cleaning & Polishing", tag: "Service", a: "43" },
  "service-foam": { label: "Foam Replacement", tag: "Service", a: "43" },
  // Galleries
  "gallery-1": { label: "Gallery 01", tag: "Our work", a: "43" },
  "gallery-2": { label: "Gallery 02", tag: "Our work", a: "43" },
  "gallery-3": { label: "Gallery 03", tag: "Our work", a: "43" },
  "gallery-4": { label: "Gallery 04", tag: "Our work", a: "43" },
  "gallery-5": { label: "Gallery 05", tag: "Our work", a: "43" },
  "gallery-6": { label: "Gallery 06", tag: "Our work", a: "43" },
  // Before / after
  "before-1": { label: "Before", tag: "Whitefield", a: "43" },
  "after-1": { label: "After", tag: "Whitefield", a: "43" },
  "before-2": { label: "Before", tag: "Indiranagar", a: "43" },
  "after-2": { label: "After", tag: "Indiranagar", a: "43" },
  "before-3": { label: "Before", tag: "HSR Layout", a: "43" },
  "after-3": { label: "After", tag: "HSR Layout", a: "43" },
  "before-4": { label: "Before", tag: "Electronic City", a: "43" },
  "after-4": { label: "After", tag: "Electronic City", a: "43" },
};

const dims = {
  "32": { w: 1600, h: 1066 },
  "43": { w: 1200, h: 900 },
  "11": { w: 1000, h: 1000 },
};

let count = 0;
for (const [name, cfg] of Object.entries(items)) {
  const { w, h } = dims[cfg.a];
  writeFileSync(
    join(outDir, `${name}.svg`),
    svg({ w, h, label: cfg.label, tag: cfg.tag })
  );
  count++;
}
console.log(`Generated ${count} placeholders in ${outDir}`);
