/**
 * Turns any picture you saved by hand (png, webp, jpg...) into a clean
 * 1000x1000 JPG on a white background and puts it in public/products/.
 *
 * Usage (from the project folder):
 *   node scripts/add-picture.mjs "C:\Users\TECLA BLISS\Downloads\photo.webp" hisense-energy-pro-x-2-5kw
 */
import fs from "node:fs";
import path from "node:path";

const [, , source, id] = process.argv;
if (!source || !id) {
  console.log('Usage: node scripts/add-picture.mjs "<path to your picture>" <product-id>');
  process.exit(1);
}
if (!fs.existsSync(source)) {
  console.log("Cannot find the picture: " + source);
  process.exit(1);
}

const out = path.join(process.cwd(), "public", "products", id + ".jpg");
fs.mkdirSync(path.dirname(out), { recursive: true });

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {}

if (sharp) {
  await sharp(source)
    .flatten({ background: "#ffffff" })
    .resize(1000, 1000, { fit: "contain", background: "#ffffff" })
    .jpeg({ quality: 86 })
    .toFile(out);
} else {
  fs.copyFileSync(source, out);
}
console.log("Saved " + out);