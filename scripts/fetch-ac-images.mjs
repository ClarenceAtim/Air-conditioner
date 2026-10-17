/**
 * Downloads one product picture for each new Eurocooling product.
 *
 * For every product it opens the listed web pages one by one, reads the main
 * picture (the page's og:image), converts it to a clean 1000x1000 JPG on a
 * white background and saves it as public/products/<id>.jpg.
 *
 * Run from the project folder:   node scripts/fetch-ac-images.mjs
 * Run again only for failures:   node scripts/fetch-ac-images.mjs --only=id1,id2
 * Overwrite pictures you have:   node scripts/fetch-ac-images.mjs --force
 *
 * Then open scripts/ac-images-preview.html in your browser and check that
 * every picture matches its name and price.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "products");
const REPORT = path.join(process.cwd(), "scripts", "ac-images-preview.html");
const FORCE = process.argv.includes("--force");
const ONLY = (process.argv.find((a) => a.startsWith("--only=")) || "")
  .replace("--only=", "")
  .split(",")
  .filter(Boolean);

/** id -> [name, price, candidate pages in order of preference] */
const PRODUCTS = {
  "kresicoklima-mobile-ac-9000-btu": ["KresicoKlima Mobile AC 9,000 BTU", 245, [
    "https://www.topratgeber24.de/monoblock-klimageraet/kresicoklima-mobile-klimaanlage-9000-btu",
    "https://www.handyhuellen.berlin/products/kresicoklima-mobile-klimaanlage-9000-btu-klimaanlage-mobil-mit-abluftschlauch-mobiles-klimagerat-mit-abluftschlauch-fur-raume-bis-zu-33m-90m-klimagerat-mit-timer-r290-weiss",
  ]],
  "comfee-breezy-cool-pro-9000-btu": ["Comfee Breezy Cool Pro 9,000 BTU", 252, [
    "https://www.airconcentre.co.uk/products/comfee-9000btu-portable-air-con-unit-mppfa-09crn7-qb6",
    "https://www.ypc.co.uk/product/comfee-by-midea-portable-air-conditioner-9000-btu-energy-efficient-air-conditioner-dehumidifier-for-rooms-with-remote-control-24hr-timer-window-vent-self-evaporating-technology-black/",
  ]],
  "dreo-ac318s-7500-btu-portable-ac": ["Dreo AC318S 7,500 BTU Portable AC", 460, [
    "https://www.smartworld.it/tecnologia/dreo-ac318s-7500-btu-3-in-1-climatizzatore-portatile-offerta-prime-day.html",
    "https://www.idealhome.co.uk/house-manual/air-quality/dreo-318s-portable-air-conditioner-review",
  ]],
  "delonghi-pinguino-pac-em82": ["De'Longhi Pinguino PAC EM82", 469, [
    "https://www.ecowizard.co.uk/portable-cooling/delonghi-pac-em82-eco-portable-air-conditioner-pinguino-9400-btu-white/",
    "https://www.therange.co.uk/diy/fans-and-dehumidifiers/fans-and-air-conditioning/delonghi-de-longhi-pac-em82-eco-portable-air-conditioner-pinguino-9400-btu-white",
    "https://www.galaxus.ch/en/s2/product/delonghi-pac-em82-32-m-9400-btuh-air-conditioners-14619437",
  ]],
  "klarstein-kraftwerk-12000-btu-portable-ac": ["Klarstein Kraftwerk 12,000 BTU", 498, [
    "https://www.vavato.com/en/l/klarstein-kraftwerk-smart-12k-portable-air-conditioner-%E2%80%93-12-000-btu-35-59-m%C2%B2-A3-48070-4794",
    "https://www.testit.de/product/2DlE2mvD29NARJRf4b5r.html",
  ]],
  "portable-split-ac-outdoor-unit": ["Portable Split AC with Outdoor Unit (generic)", 500, [
    "https://www.midea.com/nordics/cooling-heating/portasplit/product-information.portasplit",
    "https://www.midea.com/uk/air-treatment/porta-split-air-conditioner.portasplit",
  ]],
  "midea-portasplit-12000-btu": ["Midea PortaSplit 12,000 BTU", 1083, [
    "https://www.midea.com/uk/air-treatment/porta-split-air-conditioner.portasplit",
    "https://shop.tado.com/en/products/midea-portasplit-mobile-split-air-conditioner-3-5-kw",
  ]],

  "mitsubishi-electric-msz-dw35vf-muz-dw35vf": ["Mitsubishi Electric MSZ-DW35VF + MUZ-DW35VF", 564, [
    "https://www.unieuro.it/online/Condizionatori-Fissi/Mitsubishi-Electric-Monosplit-12000BTu-MUZ-DW35VF--MSZ-DW35VF-condizionatore-fisso-pidMITKITMSZDW35VF",
    "https://www.yeppon.it/products/mitsubishi-electric-kit-mono-1180925",
    "https://www.merkur.si/klimatska-naprava-msz-dw35vf-muz-dw35vf-3-5kw-notranja-in-zunanja-enota/",
  ]],
  "samsung-windfree-elite-s2-ar70f12": ["Samsung WindFree Elite S2 AR70F12", 893, [
    "https://samsung-climatesolutions.com/gb/b2c/products/rac/windfree-elite-s2.html",
    "https://climaled.fr/en/air-conditioner-wall-mono-split-samsung-ar70f12caawneu-ar70f12caawxeu-windfree-elite-s2-wifi-r32",
    "https://klima.pt/en/mural/22260-air-conditioning-monosplit-mural-windfree-elite-s2-samsung-ar70f12caawneu.html",
  ]],
  "daikin-perfera-ftxm35a-rxm35a": ["Daikin Perfera FTXM35A + RXM35A", 1187, [
    "https://www.klimaworld.com/products/daikin-klimaanlage-perfera-a-ftxm35a-rxm35a-3-5-kw-3m-leitung",
    "https://www.termix.ro/en/cumpara/air-conditioner-perfera-ftxm35a-rxm35a-34163",
    "https://www.oceanairuk.com/products/daikin-perfera-ftxm35a-wall-mount-split-air-conditioner-indoor-unit-3-5kw",
  ]],
  "daikin-perfera-sky-air-alpha-ftxm50a-rzag50b": ["Daikin Perfera Sky Air Alpha FTXM50A + RZAG50B", 1939, [
    "https://climaled.fr/en/air-conditioner-walll-mono-split-daikin-ftxm50a-rzag50b-r32-wifi-alpha-bluevolution-skyair-inverter-reversible-eco",
    "https://www.oceanairuk.com/products/daikin-perfera-ftxm50a-wall-mount-split-air-conditioner-indoor-unit-5-0kw",
    "https://www.klimaworld.com/products/daikin-klimaanlage-wandgerat-perfera-a-serie-ftxm50a-wifi-5-0-kw",
  ]],
  "daikin-perfera-sky-air-alpha-ftxm60a-rzag60b": ["Daikin Perfera Sky Air Alpha FTXM60A + RZAG60B", 2966, [
    "https://climaled.fr/en/air-conditioner-walll-mono-split-daikin-ftxm60a-rzag60b-r32-wifi-alpha-bluevolution-skyair-inverter-reversible-eco",
    "https://www.oceanairuk.com/products/daikin-perfera-ftxm60a-wall-mount-split-air-conditioner-indoor-unit-6-0kw",
  ]],
  "gree-single-split-pular-12": ["Gree Single Split (Pular 12)", 1700, [
    "https://www.remle.com/en/equipos-climatizacion/aire-acondicionado/gree-1x1-pular-12-3ngr0740-3200w499-90-0312.html",
    "https://autosolar.es/aire-acondicionado-split/aire-acondicionado-split-3200-fg-a-gree-pular-12",
    "https://airgreen.ca/en/products/mini-split-gree-pular-12-000-btu-montreal-rive-sud-rive-nord",
  ]],
  "daikin-sensira-2-5kw": ["Daikin Sensira 2.5 kW", 1900, [
    "https://www.estg.eu/en-gb/p/FTXF25E-SET/daikin-sensira-wallmounted-air-conditioner-set25-kw-ftxf25e-rxf25e",
    "https://www.oceanairuk.com/products/daikin-sensira-ftxf25e-wall-mount-split-air-conditioner-indoor-unit-white-2-5kw",
    "https://www.tradesparky.com/heating-and-ventilation/air-conditioning/air-conditioning-units/daikin-ftxf25d-25kw-wall-mounted-air-conditioning-unit",
  ]],
  "daikin-comfora-2-5kw": ["Daikin Comfora 2.5 kW", 2300, [
    "https://www.klimaworld.com/products/daikin-comfora-klimaanlage-ftxp25m-rxp25m-2-5-kw",
    "https://climaled.fr/en/wall-mounted-indoor-unit-daikin-ftxp25n9-comfora",
    "https://mkm.com/product/daikin-high-wall-air-conditioner-25kw-ftxp25m9-l046591",
  ]],
  "daikin-perfera-2-5kw": ["Daikin Perfera 2.5 kW", 2950, [
    "https://www.klimaworld.com/products/daikin-klimaanlagen-set-perfera-a-serie-ftxm25a-rxm25a-2-5-kw",
    "https://www.oceanairuk.com/products/daikin-perfera-ftxm25a-wall-mount-split-air-conditioner-indoor-unit-2-5kw",
    "https://www.airconspares.com/products/daikin-perfera-2-5kw-9000-btu-wall-mounted-air-conditioning-system",
  ]],
  "mitsubishi-electric-single-split": ["Mitsubishi Electric Single Split", 3050, [
    "https://www.klimaworld.com/products/mitsubishi-klimaanlagen-set-muz-msz-ap25vgk-2-5-kw",
    "https://www.unieuro.it/online/Condizionatori-Fissi/Mitsubishi-Electric-Monosplit-9000BTu-MUZ-AP25VG--MSZ-AP25VGK-condizionatore-fisso-pidMITKITMSZAP25VGK",
  ]],
  "daikin-stylish-2-5kw": ["Daikin Stylish 2.5 kW", 3400, [
    "https://www.clim-planete.com/2247-climatisation-mono-split-reversible-inverter-ftxa25at-rxa25a-daikin.html",
    "https://www.bittel.bg/en/inverter-air-conditioner-daikin-stylish-ftxa25-bb-rxa25-a",
    "https://www.termix.ro/en/cumpara/aer-conditionat-stylish-ftxa25bt-blackwood-4365",
  ]],
  "daikin-emura-2-5kw": ["Daikin Emura 2.5 kW", 3750, [
    "https://climaled.fr/en/wall-mounted-indoor-unit-daikin-ftxj25aw-emura-3-white-wifi-r32-bluevolution-inverter-reversible",
    "https://climaled.fr/en/air-conditioner-wall-mono-split-daikin-emura-3-ftxj25as-rxj25a-r32-wifi-silver",
    "https://www.oceanairuk.com/products/daikin-emura-ftxj25ab-wall-mount-split-air-conditioner-indoor-unit-black-2-5kw",
  ]],

  "hantech-h-pro-12000-btu-heat-pump": ["HANTECH H-Pro 12,000 BTU Heat Pump Set", 599, [
    "https://www.topratgeber24.de/luft-luft-waermepumpe/split-klimaanlage-12000-btu-hantech-h-pro-heiz-und-kuehlfunktion",
    "https://www.ebay.de/p/17066309977",
  ]],
  "kesser-12000-btu-split-set": ["KESSER 12,000 BTU Split Set", 670, [
    "https://www.mydealz.de/deals/kesser-split-klimaanlage-set-quick-connect-9000-btu-26-kw-2728268",
  ]],
  "fujitsu-asyg09kmcf-aoyg09kmcc": ["Fujitsu ASYG09KMCF + AOYG09KMCC", 767, [
    "https://climaled.fr/climatiseur-mural-mono-split-fujitsu-high-efficiency-comfort-wifi-asyg09kmcf-aoyg09kmcc",
    "https://climaled.fr/en/mono-split-wall-air-conditioner-fujitsu-asyg09kmcf-aoyg09kmcca-comfort-high-efficiency-wifi-r32-eco",
  ]],
  "midea-xtreme-save-pro-09": ["Midea Xtreme Save Pro 09 (2.6 kW)", 789, [
    "https://www.klimaworld.com/products/midea-split-klimaanlage-komplett-set-xtreme-save-pro-09-2-6-kw",
    "https://www.klimaworld.com/products/midea-split-klimaanlage-xtreme-save-pro-09-2-6-kw-quick-connect",
    "https://www.klimaanlagen-heizungen.de/midea-xtreme-save-pro-09-wandgeraet-2-6-kw/",
  ]],
  "hisense-energy-pro-x-2-5kw": ["Hisense Energy Pro X 2.5 kW", 886, [
    "https://climaled.fr/en/air-conditioner-hisense-qh25xv0ag-qe25xv2xw-energy-pro-x-wall-ac-inverter-reversible-wifi-hi-nano-auto-ai-smart",
    "https://climaled.fr/en/ac-wall-mounted-indoor-unit-hisense-qh25xv0ag-wifi-r32-air-conditioner-inverter-reversible-multi-split-energy-pro-x",
  ]],
  "haier-flexis-plus-2-5kw": ["Haier Flexis Plus 2.5 kW", 933, [
    "https://elettronew.com/en/air-conditioning/haier-flexis-air-conditioner-25kw-9000btu-wi-fi-aa-r32-white-colour-26600.html",
    "https://www.elettronew.com/en/air-conditioning/haier-flexis-plus-25kw-9000btu-wi-fi-aa-r32-air-conditioner-black-26597.html",
    "https://haierhvac.eu/products/residential-light-commercial-monosplit-light-commercial-monosplit/flexis-plus-monosplit",
  ]],
  "toshiba-shorai-edge-ras-b10g3kvsg-e": ["Toshiba Shorai Edge RAS-B10G3KVSG-E", 999, [
    "https://climaled.fr/en/air-conditioner-wall-mono-split-toshiba-ras-b10g3kvsg-e-ras-10j2avsg-e1-shorai-edge-white-series",
    "https://climaled.fr/en/indoor-wall-unit-toshiba-ras-b10g3kvsg-e-shorai-edge-white-series-reversible-smart-inverter-wifi-multi-split",
  ]],
  "panasonic-etherea-z-2-5kw-cs-z25": ["Panasonic Etherea Z 2.5 kW (CS-Z25)", 1141, [
    "https://www.aircon.panasonic.eu/GB_en/model/cs-z25zkew-1",
    "https://www.aircon.panasonic.eu/LU_de/model/kit-z25-vke-cs-z25vkew-cu-z25vke/",
    "https://panashop.ua/en/dlya_doma/konditsionery/vnutrennie_bloki/vnutrennij_blok_kondicionera_panasonic_etherea_cs-z25zkew_white",
  ]],
  "mitsubishi-electric-msz-ap25vgk-muz-ap25vg": ["Mitsubishi Electric MSZ-AP25VGK + MUZ-AP25VG", 1149, [
    "https://www.klimaworld.com/products/mitsubishi-klimaanlagen-set-muz-msz-ap25vgk-2-5-kw",
    "https://www.unieuro.it/online/Condizionatori-Fissi/Mitsubishi-Electric-Monosplit-9000BTu-MUZ-AP25VG--MSZ-AP25VGK-condizionatore-fisso-pidMITKITMSZAP25VGK",
    "https://www.merkur.si/split-enojna-inverter-mitsubishi-msz-ap25vgk-muz-ap25vg-2-5kw-notr-zun-enota/",
  ]],
  "atlantic-takao-plus-2-5kw": ["Atlantic Takao Plus 2.5 kW", 1229, [
    "https://www.domomat.com/502382-pac-air-air-monosplit-25-kw-takao-plus-atlantic-connectable-blanc-sans-mise-en-service-atlantic-873320-872157.html",
    "https://www.hellowatt.fr/la-boutique/chauffage-connecte/climatisation/atlantic/takao-line-confort-plus",
  ]],
  "olimpia-splendid-unico-heat-pump": ["Olimpia Splendid Unico Heat Pump", 1510, [
    "https://www.nationalheatershops.co.uk/p/olimpia-splendid-unico-easy-s2-hp-2kw",
    "https://climaled.fr/en/air-conditioner-olimpia-splendid-unico-air-hp-efa-0295-console-eco-without-outdoor-unit-r32",
    "https://electronics.jidipi.com/d00085444/en/olimpiasplendid-unico-air-conditioner",
  ]],
  "daikin-stylish-ftxa25-rxa25a": ["Daikin Stylish FTXA25 + RXA25A", 1547, [
    "https://www.clim-planete.com/2247-climatisation-mono-split-reversible-inverter-ftxa25at-rxa25a-daikin.html",
    "https://www.bittel.bg/en/inverter-air-conditioner-daikin-stylish-ftxa25-bb-rxa25-a",
    "https://www.termix.ro/en/cumpara/aer-conditionat-stylish-ftxa25bt-blackwood-4365",
  ]],
  "mitsubishi-kirigamine-style-msz-ln25vgv": ["Mitsubishi Kirigamine Style MSZ-LN25VGV", 1659, [
    "https://www.climamania.com/en/air-conditioning-mitsubishi-msz-ln25vg-blanco-kirigamine-style.html",
    "https://www.unieuro.it/online/Condizionatori-Fissi/Mitsubishi-Electric-Monosplit-9000BTu-MSZ-LN25VGV--MUZ-LN25VG-condizionatore-fisso-pidMITKITMSZLN25VGV",
    "https://www.climamania.com/en/mitsubishi-msz-ln25vg-w-int-blanco-kirigamine.html",
  ]],
  "toshiba-seiya-single-split": ["Toshiba Seiya / Seiya+ Single Split", 2000, [
    "https://climaled.fr/en/indoor-wall-unit-toshiba-ras-b10e2kvg-e-seiya-series-reversible-smart-inverter-wifi-multi-split-silent-r32",
    "https://www.slovklima.sk/en/product/toshiba-wall-unit-multi-r32/",
  ]],

  "daikin-perfera-ftxm35a-indoor-unit": ["Daikin Perfera FTXM35A Indoor Unit", 583, [
    "https://www.oceanairuk.com/products/daikin-perfera-ftxm35a-wall-mount-split-air-conditioner-indoor-unit-3-5kw",
    "https://www.klimaworld.com/products/daikin-klimaanlage-perfera-a-ftxm35a-rxm35a-3-5-kw-3m-leitung",
  ]],
  "gree-dual-split-2-rooms": ["Gree Dual Split (2 Indoor Units)", 3000, [
    "https://www.termix.ro/en/cumpara/gree-free-match-dual-split-ac-2x7000-btu-wi-fi-r32-termix-39595",
    "https://www.estg.eu/en-gb/p/MTS2R-0912P-SET/tosot-pular-by-gree-multisplit-inverter-air-conditioner-0912p-r32-52-kwset",
  ]],
  "daikin-multi-split-2-rooms": ["Daikin Multi-Split, 2 Rooms", 4250, [
    "https://groupsumi.it/en/climate-control/air-conditioning/split-air-conditioning/daikin-perfera-2x1-air-conditioner-with-wifi-2-5-kw-9000-btu-kitdaiper2mxm40a2525",
    "https://groupsumi.pt/en/climate-control/air-conditioning/split-air-conditioning/daikin-perfera-2x1-air-conditioner-with-wifi-2-5-kw-9000-btu-kitdaiper2mxm40a2525",
    "https://www.klimaanlagen-heizungen.de/daikin-klimaanlage-aussengeraet-4-0-kw-2mxm40a/",
  ]],
  "daikin-multi-split-3-5-rooms": ["Daikin Multi-Split, 3 to 5 Rooms", 7000, [
    "https://groupsumi.it/en/climate-control/air-conditioning/split-air-conditioning/daikin-perfera-2x1-air-conditioner-with-wifi-2-5-kw-9000-btu-kitdaiper2mxm40a2525",
    "https://www.klimaanlagen-heizungen.de/daikin-klimaanlage-aussengeraet-4-0-kw-2mxm40a/",
  ]],
};

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.log("NOTE: 'sharp' not found, pictures will be saved without resizing.");
}

function decode(s) {
  return s.replace(/&amp;/g, "&").replace(/&#38;/g, "&").trim();
}

/** Returns image URLs found in a page: og:image, twitter:image, json-ld image. */
export function findImages(html, base) {
  const out = [];
  const metaRe = /<meta\s+[^>]*>/gi;
  for (const tag of html.match(metaRe) || []) {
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

async function get(url, asBuffer) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "text/html,image/*,*/*", "Accept-Language": "en" },
    redirect: "follow",
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return asBuffer ? Buffer.from(await res.arrayBuffer()) : await res.text();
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
let ok = 0;
const failed = [];

for (const [id, [name, price, pages]] of Object.entries(PRODUCTS)) {
  if (ONLY.length && !ONLY.includes(id)) continue;
  const file = path.join(OUT, id + ".jpg");
  if (fs.existsSync(file) && !FORCE && !ONLY.length) {
    console.log("skip (exists)  " + id);
    rows.push({ id, name, price, source: "already in public/products" });
    ok++;
    continue;
  }
  let source = null;
  for (const page of pages) {
    try {
      await trySave(id, page);
      source = page;
      break;
    } catch (e) {
      console.log("   " + id + " <- " + new URL(page).hostname + ": " + e.message);
    }
  }
  if (source) {
    console.log("OK             " + id);
    ok++;
  } else {
    console.log("FAILED         " + id);
    failed.push(id);
  }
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
  `<!doctype html><meta charset="utf-8"><title>Eurocooling picture check</title>
<style>body{font:14px system-ui;margin:20px;background:#f4f6f8}h1{font-size:20px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
.c{background:#fff;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:4px;box-shadow:0 1px 3px #0002}
.c img{width:100%;aspect-ratio:1;object-fit:contain;background:#fff;border-radius:6px}
.c span{color:#0a6;font-weight:700}small{color:#667;word-break:break-all}.s{font-size:11px}
.bad{outline:3px solid #e33}</style>
<h1>Check each picture matches its name and price (${ok} of ${rows.length} found)</h1>
<div class="g">${cards}</div>`
);

console.log("\nDone: " + ok + " of " + rows.length + " pictures saved.");
if (failed.length) console.log("Failed: " + failed.join(","));
console.log("Now open scripts/ac-images-preview.html in your browser.");