/**
 * Second pass: finds pictures for the products the first run could not get,
 * using different shop pages, and retries pages that were busy (HTTP 429).
 *
 * Run from the project folder:   node scripts/fetch-ac-images-fix.mjs
 * Then open scripts/ac-images-fix-preview.html to check the pictures.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "products");
const REPORT = path.join(process.cwd(), "scripts", "ac-images-fix-preview.html");

/** id -> [name, price, candidate pages] */
const PRODUCTS = {
  "klarstein-kraftwerk-12000-btu-portable-ac": ["Klarstein Kraftwerk 12,000 BTU", 498, [
    "https://www.vavato.com/en/l/klarstein-kraftwerk-smart-12k-portable-air-conditioner-%E2%80%93-12-000-btu-35-59-m%C2%B2-A3-48070-4794",
    "https://www.boulanger.com/ref/9000430849",
    "https://www.smart-home-fox.de/deals-klarstein-kraftwerk-prime-day-angebot",
    "https://manuals.plus/asin/B09311CYWH",
    "https://www.neozone.org/bon-plan/le-climatiseur-portable-klarstein-affiche-une-belle-reduction-de-29-dans-cette-boutique",
  ]],
  "fujitsu-asyg09kmcf-aoyg09kmcc": ["Fujitsu ASYG09KMCF + AOYG09KMCC", 767, [
    "https://www.ocu.org/vivienda-y-energia/aire-acondicionado/comparador/fujitsu-asy25uikmcwifi-asyg09kmcf-aoyg09kmcc/53/112623",
    "https://www.meltex.fi/en/product/heat-and-water/heat-pumps/air-source-heat-pumps-1/air-heat-pump-general-ashg09kmcc/",
  ]],
  "hisense-energy-pro-x-2-5kw": ["Hisense Energy Pro X 2.5 kW", 886, [
    "https://pl.hisense.com/produkty/oczyszczanie-powietrza/klimatyzacja/klimatyzatory-multi-split/AIR-CONDITIONER-QH25XV4AG-HSN/p/000000000020015472",
    "https://pl.hisense.com/produkty/oczyszczanie-powietrza/klimatyzacja/klimatyzatory-multi-split/AIR-CONDITIONER-QH25XV4BG-HSN/p/000000000020015475",
  ]],
  "haier-flexis-plus-2-5kw": ["Haier Flexis Plus 2.5 kW", 933, [
    "https://haierhvac.eu/products/residential-light-commercial-multisplit/flexis-plus",
    "https://haierhvac.eu/products/residential-light-commercial-monosplit-light-commercial-monosplit/flexis-plus-monosplit",
  ]],
  "toshiba-shorai-edge-ras-b10g3kvsg-e": ["Toshiba Shorai Edge RAS-B10G3KVSG-E", 999, [
    "https://www.bittel.bg/en/inverter-air-conditioner-toshiba-shorai-edge-ras-b10-g3-kvsg-e-ras-10-j2-avsg-e1",
    "https://www.skroutz.eu/s/41359505/Toshiba-Shorai-Edge-Wall-mounted-Indoor-Unit-9000-Btu.html",
    "https://www.nabava.net/klima-uredaji/toshiba-shorai-edge-ras-b10g3kvsg-e-ras-10j2avsg-e1-klima-uredaj-cijena-inverter-r32-441831941",
    "https://www.deco.proteste.pt/eletrodomesticos/ar-condicionado/comparar/toshiba-ras-b10g3kvsg-e-ras-10j2avsg-e1-shorai-edge/53/112634",
  ]],
  "atlantic-takao-plus-2-5kw": ["Atlantic Takao Plus 2.5 kW", 1229, [
    "https://www.domomat.com/502156-unite-interieure-clim-reversible-25kw-takao-plus-atlantic-connectable-260-580m3h-avec-detecteur-blanc-atlantic-873320.html",
    "https://www.quelleenergie.fr/economies-energie/climatisation/atlantic",
  ]],
  "toshiba-seiya-single-split": ["Toshiba Seiya / Seiya+ Single Split", 2000, [
    "https://www.nabava.net/klima-uredaji/toshiba-seiya-ras-b10e2kvg-e-ras-10e2avg-e-klima-uredaj-cijena-inverter-r32-232001861",
    "https://www.slovklima.sk/en/product/toshiba-wall-unit-multi-r32/",
    "https://www.deco.proteste.pt/eletrodomesticos/ar-condicionado/comparar/toshiba-ras-b10s4kvg-e-ras-10e2avg-e-seya-connect/53/130366",
  ]],
  "gree-dual-split-2-rooms": ["Gree Dual Split (2 Indoor Units)", 3000, [
    "https://www.termix.ro/en/cumpara/gree-free-match-dual-split-ac-2x7000-btu-wi-fi-r32-termix-39595",
    "https://www.estg.eu/en-gb/p/MTS2R-0912P-SET/tosot-pular-by-gree-multisplit-inverter-air-conditioner-0912p-r32-52-kwset",
    "https://www.termix.ro/en/cumpara/gree-free-match-dual-split-ac-7000-9000-btu-wi-fi-r32-39597",
  ]],
};

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.log("NOTE: 'sharp' not found, pictures will be saved without resizing.");
}

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#38;/g, "&").trim();

function findImages(html, base) {
  const out = [];
  for (const tag of html.match(/<meta\s+[^>]*>/gi) || []) {
    const key = /(?:property|name)=["'](og:image(?::secure_url)?|twitter:image(?::src)?)["']/i.exec(tag);
    const val = /content=["']([^"']+)["']/i.exec(tag);
    if (key && val) out.push(val[1]);
  }
  const ld = /"image"\s*:\s*\[?\s*"([^"]+)"/i.exec(html);
  if (ld) out.push(ld[1]);
  const seen = new Set();
  const urls = [];
  for (const raw of out) {
    try {
      const u = new URL(decode(raw), base).href;
      if (!seen.has(u)) {
        seen.add(u);
        urls.push(u);
      }
    } catch {}
  }
  return urls;
}

/** fetch with up to 3 tries; waits and retries when the site is busy. */
async function get(url, asBuffer) {
  let last;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA, Accept: "text/html,image/*,*/*", "Accept-Language": "en" },
        redirect: "follow",
        signal: AbortSignal.timeout(30000),
      });
      if (res.status === 429 || res.status >= 500) throw new Error("HTTP " + res.status);
      if (!res.ok) throw new Error("HTTP " + res.status);
      return asBuffer ? Buffer.from(await res.arrayBuffer()) : await res.text();
    } catch (e) {
      last = e;
      if (/HTTP 40[1346]/.test(e.message)) break;
      await sleep(4000 * (i + 1));
    }
  }
  throw last;
}

async function trySave(id, pageUrl) {
  const html = await get(pageUrl, false);
  for (const imgUrl of findImages(html, pageUrl)) {
    if (/logo|favicon|placeholder|sprite/i.test(imgUrl)) continue;
    try {
      const buf = await get(imgUrl, true);
      if (buf.length < 8000) continue;
      const file = path.join(OUT, id + ".jpg");
      if (sharp) {
        const meta = await sharp(buf).metadata();
        if ((meta.width || 0) < 300 || (meta.height || 0) < 300) continue;
        await sharp(buf)
          .flatten({ background: "#ffffff" })
          .resize(1000, 1000, { fit: "contain", background: "#ffffff" })
          .jpeg({ quality: 86 })
          .toFile(file);
      } else {
        fs.writeFileSync(file, buf);
      }
      return imgUrl;
    } catch {}
  }
  throw new Error("no usable picture on page");
}

fs.mkdirSync(OUT, { recursive: true });
const rows = [];
const failed = [];

for (const [id, [name, price, pages]] of Object.entries(PRODUCTS)) {
  let source = null;
  for (const page of pages) {
    try {
      await trySave(id, page);
      source = page;
      break;
    } catch (e) {
      console.log("   " + id + " <- " + new URL(page).hostname + ": " + e.message);
    }
    await sleep(1500);
  }
  console.log((source ? "OK             " : "FAILED         ") + id);
  if (!source) failed.push(id);
  rows.push({ id, name, price, source: source || "NOT FOUND" });
}

const cards = rows
  .map(
    (r) => `<div class="c ${r.source === "NOT FOUND" ? "bad" : ""}">
  <img src="../public/products/${r.id}.jpg" alt="">
  <b>${r.name}</b><span>€${r.price.toLocaleString("en")}</span>
  <small>${r.id}</small>
  <small class="s">${r.source}</small>
</div>`
  )
  .join("\n");
fs.writeFileSync(
  REPORT,
  `<!doctype html><meta charset="utf-8"><title>Eurocooling picture check (second pass)</title>
<style>body{font:14px system-ui;margin:20px;background:#f4f6f8}h1{font-size:20px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
.c{background:#fff;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:4px;box-shadow:0 1px 3px #0002}
.c img{width:100%;aspect-ratio:1;object-fit:contain;background:#fff;border-radius:6px}
.c span{color:#0a6;font-weight:700}small{color:#667;word-break:break-all}.s{font-size:11px}
.bad{outline:3px solid #e33}</style>
<h1>Second pass: check each picture matches its name and price (${rows.length - failed.length} of ${rows.length} found)</h1>
<div class="g">${cards}</div>`
);

console.log("\nDone: " + (rows.length - failed.length) + " of " + rows.length + " pictures saved.");
if (failed.length) console.log("Still missing: " + failed.join(","));
console.log("Now open scripts/ac-images-fix-preview.html in your browser.");