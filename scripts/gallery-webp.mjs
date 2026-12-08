import sharp from "sharp";
import { statSync } from "node:fs";

// Curated landscape shots (higher-res) from the raw gallery dump.
const picks = [
  "img_21", "img_23", "img_29", "img_30", "img_31",
  "img_32", "img_110", "img_111", "img_113", "img_114",
  "img_115", "img_116", "img_126", "img_14", "img_100",
];

const kb = (p) => Math.round(statSync(p).size / 1024);
let total = 0;
let i = 1;
for (const name of picks) {
  const inp = `public/images/gallery/${name}.jpeg`;
  const out = `public/images/gallery/gallery-${String(i).padStart(2, "0")}.webp`;
  await sharp(inp)
    .resize(1280, 1280, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(out);
  const a = kb(out);
  total += a;
  console.log(`${name}.jpeg -> ${out}  (${a}KB)`);
  i++;
}
console.log(`\n${picks.length} images, ${total}KB total`);
