import sharp from "sharp";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.png$/i.test(e)) out.push(p);
  }
  return out;
}

const inputs = walk("public");
// The areas map is a JPEG — convert it too for consistency + size.
inputs.push("public/areas-we-serve.jpeg");

const kb = (p) => Math.round(statSync(p).size / 1024);

let before = 0;
let after = 0;
for (const inp of inputs) {
  const out = inp.replace(/\.(png|jpe?g)$/i, ".webp");
  const isLogo = /ssw-logo/.test(inp);
  const isMap = /areas-we-serve/.test(inp);
  const cap = isLogo ? null : isMap ? 2000 : 1600;
  const quality = isLogo ? 90 : isMap ? 82 : 80;

  let img = sharp(inp);
  if (cap) img = img.resize(cap, cap, { fit: "inside", withoutEnlargement: true });
  await img.webp({ quality, effort: 5 }).toFile(out);

  const b = kb(inp);
  const a = kb(out);
  before += b;
  after += a;
  console.log(`${String(b).padStart(5)}KB -> ${String(a).padStart(4)}KB  ${out}`);
}
console.log(`\nTOTAL  ${before}KB -> ${after}KB  (${Math.round((1 - after / before) * 100)}% smaller)`);
