// Generates public/og.jpeg — the 1200x630 social-share card used for Open Graph
// and Twitter previews. This is a branded placeholder; swap in a real
// photo-based card any time by overwriting public/og.jpeg (keep 1200x630, JPG or
// PNG — Open Graph does not accept WebP). Run: node scripts/og-image.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const W = 1200;
const H = 630;

const bg = "#231e19"; // dark warm brown (brand foreground)
const cream = "#f7f3ec";
const muted = "#c6b9a8";
const amber = "#cda46a"; // brand accent

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Logo: rasterise the WebP to a crisp PNG for compositing.
const logo = await sharp(readFileSync("public/ssw-logo.webp"))
  .resize(96, 96, { fit: "inside" })
  .png()
  .toBuffer();

const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="${bg}"/>
  <rect x="0" y="0" width="${W}" height="12" fill="${amber}"/>

  <text x="214" y="112" font-family="Helvetica, Arial, sans-serif" font-size="26"
        letter-spacing="6" fill="${amber}">CUSTOM SOFAS &amp; RESTORATION</text>

  <text x="90" y="310" font-family="Georgia, 'Times New Roman', serif" font-size="104"
        font-weight="bold" fill="${cream}">Shanthi Sofa Works</text>

  <text x="92" y="378" font-family="Helvetica, Arial, sans-serif" font-size="36"
        fill="${muted}">${esc("Bangalore's trusted sofa makers & restoration craftsmen")}</text>

  <line x1="92" y1="470" x2="1110" y2="470" stroke="${amber}" stroke-opacity="0.35" stroke-width="2"/>

  <text x="92" y="540" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="${cream}">
    20+ yrs  <tspan fill="${muted}">·</tspan>  2500+ homes  <tspan fill="${muted}">·</tspan>  Free doorstep inspection
  </text>
  <text x="1110" y="540" text-anchor="end" font-family="Helvetica, Arial, sans-serif"
        font-size="30" fill="${amber}">shanthisofaworks.com</text>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: logo, top: 54, left: 90 }])
  .jpeg({ quality: 88 })
  .toFile("public/og.jpeg");

console.log("Wrote public/og.jpeg (1200x630)");
