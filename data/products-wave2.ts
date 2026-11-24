/**
 * Wave 2 catalogue expansion (November 2026): wall-mounted split systems,
 * air-to-air heat pumps, multi-split sets, window units, portable air
 * conditioners, dehumidifiers and smart thermostats. Every model is a real
 * product with a price verified against live EU retailer listings; specs
 * are included only where verified.
 *
 * Product images live in /public/products/<id>.jpg.
 */
import type { CategorySlug, Product } from "./products";

/** Local product image path. Files live in /public/products/. */
const img = (id: string) => `/products/${id}.jpg`;

/** Date the catalogue was last refreshed (drives the "Newest" sort). */
const ADDED = "2026-11-24";

type Includes = "equipment" | "installed" | "plug-and-play";

/** What the listed price covers, shown on every product page. */
const INCLUDES: Record<Includes, { spec: string; note: string }> = {
  equipment: {
    spec: "Equipment only (installation not included)",
    note: "The price covers the equipment only; installation by a certified installer is arranged separately.",
  },
  installed: {
    spec: "Installation included",
    note: "The listed price includes installation where we offer it; we confirm availability for your country when we confirm your order.",
  },
  "plug-and-play": {
    spec: "Plug and play, no installation needed",
    note: "No installation is needed: unpack it, set it up and switch it on.",
  },
};

const WORLD_NOTE =
  "We ship worldwide. Tell us your country and we confirm voltage, plug type, delivery time and shipping cost before you pay. Questions? WhatsApp +1 917-323-1461.";

function item(p: {
  id: string;
  name: string;
  category: CategorySlug;
  price: number;
  includes: Includes;
  short: string;
  full: string;
  specs: [string, string][];
  alt: string;
  featured?: boolean;
}): Product {
  const inc = INCLUDES[p.includes];
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    shortDescription: p.short,
    fullDescription: `${p.full} ${inc.note} ${WORLD_NOTE}`,
    specs: [
      ...p.specs.map(([label, value]) => ({ label, value })),
      { label: "Price includes", value: inc.spec },
    ],
    inStock: true,
    createdAt: ADDED,
    rating: 0,
    reviews: 0,
    featured: p.featured ?? false,
    image: img(p.id),
    imageAlt: p.alt,
  };
}

export const wave2Products: Product[] = [
  // ─────────────── Split Systems ───────────────
  item({
    id: "daikin-sensira-3-5kw",
    name: "Daikin Sensira FTXF35D/RXF35D",
    category: "split-systems",
    price: 775,
    includes: "equipment",
    short:
      "Daikin Sensira FTXF35D/RXF35D: a 3.5 kW (12,000 BTU/h) wall-mounted inverter split air conditioner.",
    full: "The Daikin Sensira FTXF35D/RXF35D is a wall-mounted inverter split system delivering 3.5 kW (12,000 BTU/h) of cooling. It uses R32 refrigerant, is rated energy class A++, and reaches a SEER of 6.21 and a SCOP of 4.06. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW (12,000 BTU/h)"],
      ["Energy class", "A++"],
      ["Refrigerant", "R32"],
      ["SEER", "6.21"],
      ["SCOP", "4.06"],
    ],
    alt: "Daikin Sensira FTXF35D/RXF35D wall-mounted split air conditioner",
  }),
  item({
    id: "daikin-perfera-5kw",
    name: "Daikin Perfera FTXM50A/RXM50A",
    category: "split-systems",
    price: 2461,
    includes: "equipment",
    short:
      "A 5.0 kW wall-mounted inverter split air conditioner for rooms up to 55 m².",
    full: "The Daikin Perfera FTXM50A/RXM50A is a wall-mounted inverter split system delivering 5.0 kW of cooling. It suits rooms up to 55 m². It uses R32 refrigerant, is rated energy class A++, and runs at Max. 60 dB(A) (indoor). The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "5.0 kW"],
      ["Room size", "Up to 55 m²"],
      ["Energy class", "A++"],
      ["Refrigerant", "R32"],
      ["Noise level", "Max. 60 dB(A) (indoor)"],
    ],
    alt: "Daikin Perfera FTXM50A/RXM50A wall-mounted split air conditioner",
  }),
  item({
    id: "daikin-comfora-3-5kw",
    name: "Daikin Comfora FTXP35N/RXP35N",
    category: "split-systems",
    price: 1197,
    includes: "equipment",
    short:
      "Daikin Comfora FTXP35N/RXP35N: a 3.5 kW (12,000 BTU/h) wall-mounted inverter split air conditioner.",
    full: "The Daikin Comfora FTXP35N/RXP35N is a wall-mounted inverter split system delivering 3.5 kW (12,000 BTU/h) of cooling. It uses R32 refrigerant and is rated energy class A++. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW (12,000 BTU/h)"],
      ["Energy class", "A++"],
      ["Refrigerant", "R32"],
    ],
    alt: "Daikin Comfora FTXP35N/RXP35N wall-mounted split air conditioner",
  }),
  item({
    id: "mitsubishi-electric-msz-ap50vgk-muz-ap50vg",
    name: "Mitsubishi Electric MSZ-AP50VGK/MUZ-AP50VG",
    category: "split-systems",
    price: 1575,
    includes: "equipment",
    short:
      "A 5.0 kW (18,000 BTU/h) wall-mounted inverter split air conditioner.",
    full: "The Mitsubishi Electric MSZ-AP50VGK/MUZ-AP50VG is a wall-mounted inverter split system delivering 5.0 kW (18,000 BTU/h) of cooling and 5.8 kW of heating. It is rated energy class A++ (cooling) / A++ (heating), reaches a SEER of 7.4 and a SCOP of 4.7, and runs at 28–44 dB(A) (indoor). The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "5.0 kW (18,000 BTU/h)"],
      ["Heating capacity", "5.8 kW"],
      ["Energy class", "A++ (cooling) / A++ (heating)"],
      ["SEER", "7.4"],
      ["SCOP", "4.7"],
      ["Noise level", "28–44 dB(A) (indoor)"],
    ],
    alt: "Mitsubishi Electric MSZ-AP50VGK/MUZ-AP50VG wall-mounted split air conditioner",
  }),
  item({
    id: "fujitsu-keta-asyg12keta",
    name: "Fujitsu KETA ASYG12KETA",
    category: "split-systems",
    price: 1109,
    includes: "equipment",
    short:
      "Fujitsu KETA ASYG12KETA: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The Fujitsu KETA ASYG12KETA is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "Fujitsu KETA ASYG12KETA wall-mounted split air conditioner",
  }),
  item({
    id: "fujitsu-kg-asyg12kgtb",
    name: "Fujitsu KG ASYG12KGTB",
    category: "split-systems",
    price: 1099,
    includes: "equipment",
    short:
      "Fujitsu KG ASYG12KGTB: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The Fujitsu KG ASYG12KGTB is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "Fujitsu KG ASYG12KGTB wall-mounted split air conditioner",
  }),
  item({
    id: "fujitsu-kg-asyg09kgtb",
    name: "Fujitsu KG ASYG09KGTB",
    category: "split-systems",
    price: 1039,
    includes: "equipment",
    short:
      "Fujitsu KG ASYG09KGTB: a 2.5 kW wall-mounted inverter split air conditioner.",
    full: "The Fujitsu KG ASYG09KGTB is a wall-mounted inverter split system delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Fujitsu KG ASYG09KGTB wall-mounted split air conditioner",
  }),
  item({
    id: "fuji-electric-rsg12lmcb",
    name: "Fuji Electric RSG12LMCB",
    category: "split-systems",
    price: 1109,
    includes: "equipment",
    short:
      "Fuji Electric RSG12LMCB: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The Fuji Electric RSG12LMCB is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "Fuji Electric RSG12LMCB wall-mounted split air conditioner",
  }),
  item({
    id: "fuji-electric-rsg09lmcb",
    name: "Fuji Electric RSG09LMCB",
    category: "split-systems",
    price: 1079,
    includes: "equipment",
    short:
      "Fuji Electric RSG09LMCB: a 2.5 kW wall-mounted inverter split air conditioner.",
    full: "The Fuji Electric RSG09LMCB is a wall-mounted inverter split system delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Fuji Electric RSG09LMCB wall-mounted split air conditioner",
  }),
  item({
    id: "panasonic-etherea-xz-3-5kw",
    name: "Panasonic Etherea XZ CS-XZ35ZKEWH/CU-Z35ZKE",
    category: "split-systems",
    price: 1079,
    includes: "equipment",
    short:
      "Panasonic Etherea XZ CS-XZ35ZKEWH/CU-Z35ZKE: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The Panasonic Etherea XZ CS-XZ35ZKEWH/CU-Z35ZKE is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "Panasonic Etherea XZ CS-XZ35ZKEWH/CU-Z35ZKE wall-mounted split air conditioner",
  }),
  item({
    id: "panasonic-etherea-xz-2-5kw",
    name: "Panasonic Etherea XZ CS-XZ25ZKEWH/CU-Z25ZKE",
    category: "split-systems",
    price: 1079,
    includes: "equipment",
    short:
      "Panasonic Etherea XZ CS-XZ25ZKEWH/CU-Z25ZKE: a 2.5 kW wall-mounted inverter split air conditioner.",
    full: "The Panasonic Etherea XZ CS-XZ25ZKEWH/CU-Z25ZKE is a wall-mounted inverter split system delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Panasonic Etherea XZ CS-XZ25ZKEWH/CU-Z25ZKE wall-mounted split air conditioner",
  }),
  item({
    id: "mitsubishi-heavy-srk25zs-w",
    name: "Mitsubishi Heavy SRK25ZS-W",
    category: "split-systems",
    price: 1069,
    includes: "equipment",
    short:
      "Mitsubishi Heavy SRK25ZS-W: a 2.5 kW wall-mounted inverter split air conditioner.",
    full: "The Mitsubishi Heavy SRK25ZS-W is a wall-mounted inverter split system delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Mitsubishi Heavy SRK25ZS-W wall-mounted split air conditioner",
  }),
  item({
    id: "hisense-energy-se-ka50bs0e",
    name: "Hisense Energy SE KA50BS0E",
    category: "split-systems",
    price: 1089,
    includes: "equipment",
    short:
      "Hisense Energy SE KA50BS0E: a 5.0 kW wall-mounted inverter split air conditioner.",
    full: "The Hisense Energy SE KA50BS0E is a wall-mounted inverter split system delivering 5.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "5.0 kW"],
    ],
    alt: "Hisense Energy SE KA50BS0E wall-mounted split air conditioner",
  }),
  item({
    id: "hisense-fresh-master-qf35xw00",
    name: "Hisense Fresh Master QF35XW00",
    category: "split-systems",
    price: 1059,
    includes: "equipment",
    short:
      "Hisense Fresh Master QF35XW00: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The Hisense Fresh Master QF35XW00 is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "Hisense Fresh Master QF35XW00 wall-mounted split air conditioner",
  }),
  item({
    id: "hisense-energy-pro-nordic-qg35xv0e",
    name: "Hisense Energy Pro Nordic QG35XV0E",
    category: "split-systems",
    price: 1029,
    includes: "equipment",
    short:
      "Hisense Energy Pro Nordic QG35XV0E: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The Hisense Energy Pro Nordic QG35XV0E is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "Hisense Energy Pro Nordic QG35XV0E wall-mounted split air conditioner",
  }),
  item({
    id: "samsung-windfree-comfort-ar09",
    name: "Samsung WindFree Comfort AR09 (AR60F09C1AWXEU)",
    category: "split-systems",
    price: 1059,
    includes: "equipment",
    short:
      "Samsung WindFree Comfort AR09 (AR60F09C1AWXEU): a 2.5 kW wall-mounted inverter split air conditioner.",
    full: "The Samsung WindFree Comfort AR09 (AR60F09C1AWXEU) is a wall-mounted inverter split system delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Samsung WindFree Comfort AR09 (AR60F09C1AWXEU) wall-mounted split air conditioner",
  }),
  item({
    id: "lg-dualcool-ai-deluxe-p12snd",
    name: "LG Dualcool AI Deluxe P12SND",
    category: "split-systems",
    price: 1039,
    includes: "equipment",
    short:
      "LG Dualcool AI Deluxe P12SND: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The LG Dualcool AI Deluxe P12SND is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "LG Dualcool AI Deluxe P12SND wall-mounted split air conditioner",
  }),
  item({
    id: "midea-ez-ezb-24rd6",
    name: "Midea EZ EZB-24RD6",
    category: "split-systems",
    price: 1099,
    includes: "equipment",
    short:
      "Midea EZ EZB-24RD6: a 7.0 kW wall-mounted inverter split air conditioner.",
    full: "The Midea EZ EZB-24RD6 is a wall-mounted inverter split system delivering 7.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "7.0 kW"],
    ],
    alt: "Midea EZ EZB-24RD6 wall-mounted split air conditioner",
  }),
  item({
    id: "aux-j-smart-aux-24jo",
    name: "AUX J-Smart AUX-24JO",
    category: "split-systems",
    price: 1079,
    includes: "equipment",
    short:
      "AUX J-Smart AUX-24JO: a 7.0 kW wall-mounted inverter split air conditioner.",
    full: "The AUX J-Smart AUX-24JO is a wall-mounted inverter split system delivering 7.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "7.0 kW"],
    ],
    alt: "AUX J-Smart AUX-24JO wall-mounted split air conditioner",
  }),
  item({
    id: "daikin-comfora-2kw",
    name: "Daikin Comfora FTXP20M9/RXP20M",
    category: "split-systems",
    price: 1089,
    includes: "equipment",
    short:
      "A 2.0 kW wall-mounted inverter split air conditioner.",
    full: "The Daikin Comfora FTXP20M9/RXP20M is a wall-mounted inverter split system delivering 2.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.0 kW"],
    ],
    alt: "Daikin Comfora FTXP20M9/RXP20M wall-mounted split air conditioner",
  }),
  item({
    id: "nordis-nova-nov18tc1",
    name: "Nordis Nova NOV18TC1",
    category: "split-systems",
    price: 1089,
    includes: "equipment",
    short:
      "Nordis Nova NOV18TC1: a 5.0 kW wall-mounted inverter split air conditioner.",
    full: "The Nordis Nova NOV18TC1 is a wall-mounted inverter split system delivering 5.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "5.0 kW"],
    ],
    alt: "Nordis Nova NOV18TC1 wall-mounted split air conditioner",
  }),
  item({
    id: "nordis-orion-evo-oe18tc1",
    name: "Nordis Orion Evo OE18TC1",
    category: "split-systems",
    price: 1029,
    includes: "equipment",
    short:
      "Nordis Orion Evo OE18TC1: a 5.0 kW wall-mounted inverter split air conditioner.",
    full: "The Nordis Orion Evo OE18TC1 is a wall-mounted inverter split system delivering 5.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "5.0 kW"],
    ],
    alt: "Nordis Orion Evo OE18TC1 wall-mounted split air conditioner",
  }),
  item({
    id: "nordis-altair-plus-a24tc1",
    name: "Nordis Altair Plus A24TC1",
    category: "split-systems",
    price: 1019,
    includes: "equipment",
    short:
      "Nordis Altair Plus A24TC1: a 7.0 kW wall-mounted inverter split air conditioner.",
    full: "The Nordis Altair Plus A24TC1 is a wall-mounted inverter split system delivering 7.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "7.0 kW"],
    ],
    alt: "Nordis Altair Plus A24TC1 wall-mounted split air conditioner",
  }),
  item({
    id: "alpicair-awi-54hrdc1tb",
    name: "AlpicAir AWI-54HRDC1TB",
    category: "split-systems",
    price: 1089,
    includes: "equipment",
    short:
      "A wall-mounted inverter split air conditioner.",
    full: "The AlpicAir AWI-54HRDC1TB is a wall-mounted split air conditioner. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted split air conditioner"],
    ],
    alt: "AlpicAir AWI-54HRDC1TB wall-mounted split air conditioner",
  }),
  item({
    id: "fuji-electric-rsg14lmca",
    name: "Fuji Electric RSG14LMCA",
    category: "split-systems",
    price: 1039,
    includes: "equipment",
    short:
      "A 4.0 kW wall-mounted inverter split air conditioner.",
    full: "The Fuji Electric RSG14LMCA is a wall-mounted inverter split system delivering 4.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "4.0 kW"],
    ],
    alt: "Fuji Electric RSG14LMCA wall-mounted split air conditioner",
  }),
  item({
    id: "fuji-electric-rsg09ltca",
    name: "Fuji Electric RSG09LTCA",
    category: "split-systems",
    price: 1099,
    includes: "equipment",
    short:
      "Fuji Electric RSG09LTCA: a 2.5 kW wall-mounted inverter split air conditioner.",
    full: "The Fuji Electric RSG09LTCA is a wall-mounted inverter split system delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Fuji Electric RSG09LTCA wall-mounted split air conditioner",
  }),
  item({
    id: "hisense-wings-pro-kb50xs1e",
    name: "Hisense Wings Pro KB50XS1E",
    category: "split-systems",
    price: 1029,
    includes: "equipment",
    short:
      "Hisense Wings Pro KB50XS1E: a 5.0 kW wall-mounted inverter split air conditioner.",
    full: "The Hisense Wings Pro KB50XS1E is a wall-mounted inverter split system delivering 5.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "5.0 kW"],
    ],
    alt: "Hisense Wings Pro KB50XS1E wall-mounted split air conditioner",
  }),
  item({
    id: "hisense-wings-pro-kb70bt1e",
    name: "Hisense Wings Pro KB70BT1E",
    category: "split-systems",
    price: 1069,
    includes: "equipment",
    short:
      "Hisense Wings Pro KB70BT1E: a 7.0 kW wall-mounted inverter split air conditioner.",
    full: "The Hisense Wings Pro KB70BT1E is a wall-mounted inverter split system delivering 7.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "7.0 kW"],
    ],
    alt: "Hisense Wings Pro KB70BT1E wall-mounted split air conditioner",
  }),
  item({
    id: "hisense-perla-ca70bt1a",
    name: "Hisense Perla CA70BT1A",
    category: "split-systems",
    price: 1009,
    includes: "equipment",
    short:
      "Hisense Perla CA70BT1A: a 7.0 kW wall-mounted inverter split air conditioner.",
    full: "The Hisense Perla CA70BT1A is a wall-mounted inverter split system delivering 7.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "7.0 kW"],
    ],
    alt: "Hisense Perla CA70BT1A wall-mounted split air conditioner",
  }),
  item({
    id: "kesser-split-9000-btu-wifi",
    name: "Kesser Split Air Conditioner 9000 BTU WiFi",
    category: "split-systems",
    price: 365,
    includes: "equipment",
    short:
      "A 2.6 kW (9,000 BTU/h) wall-mounted inverter split air conditioner, with Wi-Fi control.",
    full: "The Kesser Split Air Conditioner 9000 BTU WiFi is a wall-mounted inverter split system delivering 2.6 kW (9,000 BTU/h) of cooling. It uses R32 refrigerant, is rated energy class A++ (cooling) / A+ (heating), and reaches a SEER of 6.3. It has Wi-Fi control. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.6 kW (9,000 BTU/h)"],
      ["Energy class", "A++ (cooling) / A+ (heating)"],
      ["Refrigerant", "R32"],
      ["SEER", "6.3"],
    ],
    alt: "Kesser Split Air Conditioner 9000 BTU WiFi wall-mounted split air conditioner",
  }),
  item({
    id: "midea-xtreme-save-pro-18",
    name: "Midea Xtreme Save Pro 18",
    category: "split-systems",
    price: 1184,
    includes: "equipment",
    short:
      "A 5.3 kW wall-mounted inverter split air conditioner.",
    full: "The Midea Xtreme Save Pro 18 is a wall-mounted inverter split system delivering 5.3 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "5.3 kW"],
    ],
    alt: "Midea Xtreme Save Pro 18 wall-mounted split air conditioner",
  }),
  item({
    id: "hisense-easy-smart-9000",
    name: "Hisense Easy Smart 9000 (CA25YR4BG)",
    category: "split-systems",
    price: 459,
    includes: "equipment",
    short:
      "A 2.5 kW (9,000 BTU/h) wall-mounted inverter split air conditioner.",
    full: "The Hisense Easy Smart 9000 (CA25YR4BG) is a wall-mounted inverter split system delivering 2.5 kW (9,000 BTU/h) of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.5 kW (9,000 BTU/h)"],
    ],
    alt: "Hisense Easy Smart 9000 (CA25YR4BG) wall-mounted split air conditioner",
  }),
  item({
    id: "hisense-smart-clima-kc70bt2b",
    name: "Hisense Smart Clima KC70BT2B",
    category: "split-systems",
    price: 995,
    includes: "equipment",
    short:
      "A 6.5 kW wall-mounted inverter split air conditioner.",
    full: "The Hisense Smart Clima KC70BT2B is a wall-mounted inverter split system delivering 6.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "6.5 kW"],
    ],
    alt: "Hisense Smart Clima KC70BT2B wall-mounted split air conditioner",
  }),
  item({
    id: "tcl-tac-18chsd-xa41",
    name: "TCL TAC-18CHSD/XA41",
    category: "split-systems",
    price: 1249,
    includes: "equipment",
    short:
      "A 5.1 kW (18,000 BTU/h) wall-mounted inverter split air conditioner.",
    full: "The TCL TAC-18CHSD/XA41 is a wall-mounted inverter split system delivering 5.1 kW (18,000 BTU/h) of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "5.1 kW (18,000 BTU/h)"],
    ],
    alt: "TCL TAC-18CHSD/XA41 wall-mounted split air conditioner",
  }),
  item({
    id: "olimpia-splendid-nexya-s5-e",
    name: "Olimpia Splendid Nexya S5 E",
    category: "split-systems",
    price: 544,
    includes: "equipment",
    short:
      "Olimpia Splendid Nexya S5 E: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The Olimpia Splendid Nexya S5 E is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "Olimpia Splendid Nexya S5 E wall-mounted split air conditioner",
  }),
  item({
    id: "bosch-cl2000-set-35-we",
    name: "Bosch Climate 2000 Set 35 WE",
    category: "split-systems",
    price: 347,
    includes: "equipment",
    short:
      "Bosch Climate 2000 Set 35 WE: a 3.5 kW wall-mounted inverter split air conditioner.",
    full: "The Bosch Climate 2000 Set 35 WE is a wall-mounted inverter split system delivering 3.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "Bosch Climate 2000 Set 35 WE wall-mounted split air conditioner",
  }),
  item({
    id: "daitsu-artic-plus-ds-9ktp-6",
    name: "Daitsu Artic Plus DS-9KTP-6",
    category: "split-systems",
    price: 439,
    includes: "equipment",
    short:
      "Daitsu Artic Plus DS-9KTP-6: a 2.5 kW wall-mounted inverter split air conditioner.",
    full: "The Daitsu Artic Plus DS-9KTP-6 is a wall-mounted inverter split system delivering 2.5 kW of cooling. It uses R32 refrigerant. It has inverter technology. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "2.5 kW"],
      ["Refrigerant", "R32"],
    ],
    alt: "Daitsu Artic Plus DS-9KTP-6 wall-mounted split air conditioner",
  }),
  item({
    id: "cecotec-energysilence-12000-airclima",
    name: "Cecotec EnergySilence 12000 AirClima",
    category: "split-systems",
    price: 299,
    includes: "equipment",
    short:
      "Cecotec EnergySilence 12000 AirClima: a 3.5 kW (12,000 BTU/h) wall-mounted inverter split air conditioner.",
    full: "The Cecotec EnergySilence 12000 AirClima is a wall-mounted inverter split system delivering 3.5 kW (12,000 BTU/h) of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Wall-mounted inverter split system"],
      ["Cooling capacity", "3.5 kW (12,000 BTU/h)"],
    ],
    alt: "Cecotec EnergySilence 12000 AirClima wall-mounted split air conditioner",
  }),
  // ─────────────── Heat Pumps ───────────────
  item({
    id: "vivax-acp-18ch50aehi",
    name: "Vivax ACP-18CH50AEHI",
    category: "heat-pumps",
    price: 1049,
    includes: "equipment",
    short:
      "Vivax ACP-18CH50AEHI: a 5.0 kW air-to-air heat pump.",
    full: "The Vivax ACP-18CH50AEHI is an air-to-air heat pump delivering 5.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "5.0 kW"],
    ],
    alt: "Vivax ACP-18CH50AEHI air-to-air heat pump",
  }),
  item({
    id: "vivax-acp-18ch50aehi-gold",
    name: "Vivax ACP-18CH50AEHI Gold",
    category: "heat-pumps",
    price: 1109,
    includes: "equipment",
    short:
      "Vivax ACP-18CH50AEHI Gold: a 5.0 kW air-to-air heat pump.",
    full: "The Vivax ACP-18CH50AEHI Gold is an air-to-air heat pump delivering 5.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "5.0 kW"],
      ["Colour", "Gold"],
    ],
    alt: "Vivax ACP-18CH50AEHI Gold air-to-air heat pump",
  }),
  item({
    id: "cooper-hunter-supreme-ch-s09ftxam2s",
    name: "Cooper&Hunter Supreme CH-S09FTXAM2S",
    category: "heat-pumps",
    price: 1099,
    includes: "equipment",
    short:
      "Cooper&Hunter Supreme CH-S09FTXAM2S: a 2.5 kW air-to-air heat pump.",
    full: "The Cooper&Hunter Supreme CH-S09FTXAM2S is an air-to-air heat pump delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Cooper&Hunter Supreme CH-S09FTXAM2S air-to-air heat pump",
  }),
  item({
    id: "mitsubishi-heavy-srk20zs-wb",
    name: "Mitsubishi Heavy SRK20ZS-WB",
    category: "heat-pumps",
    price: 1049,
    includes: "equipment",
    short:
      "Mitsubishi Heavy SRK20ZS-WB: a 2.0 kW air-to-air heat pump.",
    full: "The Mitsubishi Heavy SRK20ZS-WB is an air-to-air heat pump delivering 2.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "2.0 kW"],
    ],
    alt: "Mitsubishi Heavy SRK20ZS-WB air-to-air heat pump",
  }),
  item({
    id: "panasonic-etherea-xz-2kw",
    name: "Panasonic Etherea XZ CS-XZ20ZKEWH",
    category: "heat-pumps",
    price: 1039,
    includes: "equipment",
    short:
      "Panasonic Etherea XZ CS-XZ20ZKEWH: a 2.0 kW air-to-air heat pump.",
    full: "The Panasonic Etherea XZ CS-XZ20ZKEWH is an air-to-air heat pump delivering 2.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "2.0 kW"],
    ],
    alt: "Panasonic Etherea XZ CS-XZ20ZKEWH air-to-air heat pump",
  }),
  item({
    id: "alpicair-awi-40hrdc1a",
    name: "AlpicAir AWI-40HRDC1A",
    category: "heat-pumps",
    price: 1059,
    includes: "equipment",
    short:
      "AlpicAir AWI-40HRDC1A: an air-to-air heat pump.",
    full: "The AlpicAir AWI-40HRDC1A is an air-to-air heat pump. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
    ],
    alt: "AlpicAir AWI-40HRDC1A air-to-air heat pump",
  }),
  item({
    id: "alpicair-awi-20hrdc1a",
    name: "AlpicAir AWI-20HRDC1A",
    category: "heat-pumps",
    price: 1019,
    includes: "equipment",
    short:
      "AlpicAir AWI-20HRDC1A: an air-to-air heat pump.",
    full: "The AlpicAir AWI-20HRDC1A is an air-to-air heat pump. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
    ],
    alt: "AlpicAir AWI-20HRDC1A air-to-air heat pump",
  }),
  item({
    id: "nordis-nova-nov18tc1-black",
    name: "Nordis Nova NOV18TC1 Black",
    category: "heat-pumps",
    price: 1109,
    includes: "equipment",
    short:
      "Nordis Nova NOV18TC1 Black: a 5.0 kW air-to-air heat pump.",
    full: "The Nordis Nova NOV18TC1 Black is an air-to-air heat pump delivering 5.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "5.0 kW"],
      ["Colour", "Black"],
    ],
    alt: "Nordis Nova NOV18TC1 Black air-to-air heat pump",
  }),
  item({
    id: "fujitsu-keta-asyg14keta",
    name: "Fujitsu KETA ASYG14KETA",
    category: "heat-pumps",
    price: 1439,
    includes: "equipment",
    short:
      "Fujitsu KETA ASYG14KETA: a 4.0 kW air-to-air heat pump.",
    full: "The Fujitsu KETA ASYG14KETA is an air-to-air heat pump delivering 4.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "4.0 kW"],
    ],
    alt: "Fujitsu KETA ASYG14KETA air-to-air heat pump",
  }),
  item({
    id: "fujitsu-kg-asyg14kgtb",
    name: "Fujitsu KG ASYG14KGTB",
    category: "heat-pumps",
    price: 1539,
    includes: "equipment",
    short:
      "Fujitsu KG ASYG14KGTB: a 4.0 kW air-to-air heat pump.",
    full: "The Fujitsu KG ASYG14KGTB is an air-to-air heat pump delivering 4.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "4.0 kW"],
    ],
    alt: "Fujitsu KG ASYG14KGTB air-to-air heat pump",
  }),
  item({
    id: "fujitsu-asyg14lmcb",
    name: "Fujitsu ASYG14LMCB",
    category: "heat-pumps",
    price: 1419,
    includes: "equipment",
    short:
      "Fujitsu ASYG14LMCB: a 4.0 kW air-to-air heat pump.",
    full: "The Fujitsu ASYG14LMCB is an air-to-air heat pump delivering 4.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "4.0 kW"],
    ],
    alt: "Fujitsu ASYG14LMCB air-to-air heat pump",
  }),
  item({
    id: "daikin-emura-3-5kw",
    name: "Daikin Emura FTXJ35AW/RXJ35A",
    category: "heat-pumps",
    price: 2008,
    includes: "equipment",
    short:
      "A 3.4 kW (12,000 BTU/h) air-to-air heat pump for rooms up to 35 m², with Wi-Fi control.",
    full: "The Daikin Emura FTXJ35AW/RXJ35A is an air-to-air heat pump delivering 3.4 kW (12,000 BTU/h) of cooling. It suits rooms up to 35 m². It is rated energy class A+++ (cooling) / A+++ (heating). It has Wi-Fi control. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "3.4 kW (12,000 BTU/h)"],
      ["Room size", "Up to 35 m²"],
      ["Energy class", "A+++ (cooling) / A+++ (heating)"],
    ],
    alt: "Daikin Emura FTXJ35AW/RXJ35A air-to-air heat pump",
  }),
  item({
    id: "mitsubishi-kirigamine-style-3-5kw",
    name: "Mitsubishi Electric Kirigamine Style MSZ-LN35VG",
    category: "heat-pumps",
    price: 1420,
    includes: "equipment",
    short:
      "A 3.5 kW air-to-air heat pump.",
    full: "The Mitsubishi Electric Kirigamine Style MSZ-LN35VG is an air-to-air heat pump delivering 3.5 kW of cooling. It uses R32 refrigerant, is rated energy class A+++ (cooling) / A+++ (heating), and reaches a SEER of 9.5 and a SCOP of 5.1. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "3.5 kW"],
      ["Energy class", "A+++ (cooling) / A+++ (heating)"],
      ["Refrigerant", "R32"],
      ["SEER", "9.5"],
      ["SCOP", "5.1"],
    ],
    alt: "Mitsubishi Electric Kirigamine Style MSZ-LN35VG air-to-air heat pump",
  }),
  item({
    id: "mitsubishi-kirigamine-style-5kw",
    name: "Mitsubishi Electric Kirigamine Style MSZ-LN50VG",
    category: "heat-pumps",
    price: 2049,
    includes: "equipment",
    short:
      "Mitsubishi Electric Kirigamine Style MSZ-LN50VG: a 5.0 kW air-to-air heat pump.",
    full: "The Mitsubishi Electric Kirigamine Style MSZ-LN50VG is an air-to-air heat pump delivering 5.0 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "5.0 kW"],
    ],
    alt: "Mitsubishi Electric Kirigamine Style MSZ-LN50VG air-to-air heat pump",
  }),
  item({
    id: "mitsubishi-kirigamine-zen-ef42",
    name: "Mitsubishi Electric Kirigamine Zen MSZ-EF42VG",
    category: "heat-pumps",
    price: 1446,
    includes: "equipment",
    short:
      "A 4.2 kW air-to-air heat pump.",
    full: "The Mitsubishi Electric Kirigamine Zen MSZ-EF42VG is an air-to-air heat pump delivering 4.2 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "4.2 kW"],
    ],
    alt: "Mitsubishi Electric Kirigamine Zen MSZ-EF42VG air-to-air heat pump",
  }),
  item({
    id: "daikin-ururu-sarara-2-5kw",
    name: "Daikin Ururu Sarara FTXZ25N/RXZ25N",
    category: "heat-pumps",
    price: 2466,
    includes: "equipment",
    short:
      "Daikin Ururu Sarara FTXZ25N/RXZ25N: a 2.5 kW air-to-air heat pump.",
    full: "The Daikin Ururu Sarara FTXZ25N/RXZ25N is an air-to-air heat pump delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Daikin Ururu Sarara FTXZ25N/RXZ25N air-to-air heat pump",
  }),
  item({
    id: "daikin-stylish-3-5kw",
    name: "Daikin Stylish FTXA35CW/RXA35A",
    category: "heat-pumps",
    price: 2520,
    includes: "equipment",
    short:
      "A 3.4 kW air-to-air heat pump for rooms of 30–35 m², with Wi-Fi control, rated energy class A+++.",
    full: "The Daikin Stylish FTXA35CW/RXA35A is an air-to-air heat pump delivering 3.4 kW of cooling and 4.0 kW of heating. It suits rooms of 30–35 m². It uses R32 refrigerant and is rated energy class A+++. It has Wi-Fi control. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "3.4 kW"],
      ["Heating capacity", "4.0 kW"],
      ["Room size", "30–35 m²"],
      ["Energy class", "A+++"],
      ["Refrigerant", "R32"],
    ],
    alt: "Daikin Stylish FTXA35CW/RXA35A air-to-air heat pump",
  }),
  item({
    id: "toshiba-daiseikai-9-3-5kw",
    name: "Toshiba Daiseikai 9 RAS-13PKVPG-E/RAS-13PAVPG-E",
    category: "heat-pumps",
    price: 2410,
    includes: "equipment",
    short:
      "A 3.5 kW air-to-air heat pump, with Wi-Fi control.",
    full: "The Toshiba Daiseikai 9 RAS-13PKVPG-E/RAS-13PAVPG-E is an air-to-air heat pump delivering 3.5 kW of cooling and 4.0 kW of heating. It uses R32 refrigerant and runs at 20–44 dB(A). It has Wi-Fi control. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "3.5 kW"],
      ["Heating capacity", "4.0 kW"],
      ["Refrigerant", "R32"],
      ["Noise level", "20–44 dB(A)"],
    ],
    alt: "Toshiba Daiseikai 9 RAS-13PKVPG-E/RAS-13PAVPG-E air-to-air heat pump",
  }),
  item({
    id: "mitsubishi-heavy-srk35zsx-w",
    name: "Mitsubishi Heavy SRK35ZSX-W",
    category: "heat-pumps",
    price: 1967,
    includes: "equipment",
    short:
      "A 3.5 kW (12,000 BTU/h) air-to-air heat pump, rated energy class A+++.",
    full: "The Mitsubishi Heavy SRK35ZSX-W is an air-to-air heat pump delivering 3.5 kW (12,000 BTU/h) of cooling. It uses R32 refrigerant, is rated energy class A+++, and runs at 19–43 dB(A). The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "3.5 kW (12,000 BTU/h)"],
      ["Energy class", "A+++"],
      ["Refrigerant", "R32"],
      ["Noise level", "19–43 dB(A)"],
    ],
    alt: "Mitsubishi Heavy SRK35ZSX-W air-to-air heat pump",
  }),
  item({
    id: "mitsubishi-heavy-srk25zsx-wt",
    name: "Mitsubishi Heavy SRK25ZSX-WT",
    category: "heat-pumps",
    price: 1820,
    includes: "equipment",
    short:
      "Mitsubishi Heavy SRK25ZSX-WT: a 2.5 kW air-to-air heat pump.",
    full: "The Mitsubishi Heavy SRK25ZSX-WT is an air-to-air heat pump delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Mitsubishi Heavy SRK25ZSX-WT air-to-air heat pump",
  }),
  item({
    id: "gree-amber-3-5kw",
    name: "Gree Amber GWH12YC",
    category: "heat-pumps",
    price: 775,
    includes: "equipment",
    short:
      "A 3.5 kW air-to-air heat pump, with Wi-Fi control, rated energy class A+++.",
    full: "The Gree Amber GWH12YC is an air-to-air heat pump delivering 3.5 kW of cooling. It uses R32 refrigerant, is rated energy class A+++, and reaches a SEER of 8.5 and a SCOP of 4.4. It has Wi-Fi control. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "3.5 kW"],
      ["Energy class", "A+++"],
      ["Refrigerant", "R32"],
      ["SEER", "8.5"],
      ["SCOP", "4.4"],
    ],
    alt: "Gree Amber GWH12YC air-to-air heat pump",
  }),
  item({
    id: "gree-amber-2-5kw",
    name: "Gree Amber GWH09YC",
    category: "heat-pumps",
    price: 723,
    includes: "equipment",
    short:
      "Gree Amber GWH09YC: a 2.5 kW air-to-air heat pump.",
    full: "The Gree Amber GWH09YC is an air-to-air heat pump delivering 2.5 kW of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "2.5 kW"],
    ],
    alt: "Gree Amber GWH09YC air-to-air heat pump",
  }),
  item({
    id: "samsung-windfree-avant-5kw",
    name: "Samsung WindFree Avant F-AR18AVB",
    category: "heat-pumps",
    price: 1730,
    includes: "equipment",
    short:
      "Samsung WindFree Avant F-AR18AVB: a 5.0 kW (18,000 BTU/h) air-to-air heat pump.",
    full: "The Samsung WindFree Avant F-AR18AVB is an air-to-air heat pump delivering 5.0 kW (18,000 BTU/h) of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "5.0 kW (18,000 BTU/h)"],
    ],
    alt: "Samsung WindFree Avant F-AR18AVB air-to-air heat pump",
  }),
  item({
    id: "cecotec-airclima-12000-smartfresh-connected",
    name: "Cecotec AirClima 12000 Smartfresh Connected",
    category: "heat-pumps",
    price: 359,
    includes: "equipment",
    short:
      "A 3.5 kW (12,000 BTU/h) air-to-air heat pump.",
    full: "The Cecotec AirClima 12000 Smartfresh Connected is an air-to-air heat pump delivering 3.5 kW (12,000 BTU/h) of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "3.5 kW (12,000 BTU/h)"],
    ],
    alt: "Cecotec AirClima 12000 Smartfresh Connected air-to-air heat pump",
  }),
  item({
    id: "toyotomi-gosai-whisper-white-18cmw",
    name: "Toyotomi Gosai Whisper White GTN/GTG-18CMW",
    category: "heat-pumps",
    price: 1048,
    includes: "equipment",
    short:
      "Toyotomi Gosai Whisper White GTN/GTG-18CMW: a 5.0 kW (18,000 BTU/h) air-to-air heat pump.",
    full: "The Toyotomi Gosai Whisper White GTN/GTG-18CMW is an air-to-air heat pump delivering 5.0 kW (18,000 BTU/h) of cooling. The set includes an indoor wall unit and an outdoor unit, for fixed installation by a certified installer.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Cooling capacity", "5.0 kW (18,000 BTU/h)"],
    ],
    alt: "Toyotomi Gosai Whisper White GTN/GTG-18CMW air-to-air heat pump",
  }),
  // ─────────────── Multi-Split Systems ───────────────
  item({
    id: "daikin-stylish-2mxm40a-9-12",
    name: "Daikin Stylish Dual Split 2MXM40A (9,000 + 12,000 BTU)",
    category: "multi-split-systems",
    price: 2229,
    includes: "equipment",
    short:
      "A two-room multi-split set (9,000 + 12,000 BTU) on a single 2MXM40A outdoor unit.",
    full: "The Daikin Stylish Dual Split 2MXM40A (9,000 + 12,000 BTU) cools two rooms from a single 2MXM40A outdoor unit, with indoor units of 9,000 + 12,000 BTU. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "9,000 + 12,000 BTU"],
      ["Outdoor unit", "2MXM40A"],
    ],
    alt: "Daikin Stylish Dual Split 2MXM40A (9,000 + 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "mitsubishi-mxz-2ha40vf-hr25-hr25",
    name: "Mitsubishi Electric MXZ-2HA40VF Dual Split (2× 2.5 kW)",
    category: "multi-split-systems",
    price: 1503,
    includes: "equipment",
    short:
      "A two-room multi-split set (2.5 + 2.5 kW) on a single MXZ-2HA40VF outdoor unit.",
    full: "The Mitsubishi Electric MXZ-2HA40VF Dual Split (2× 2.5 kW) cools two rooms from a single MXZ-2HA40VF outdoor unit, with indoor units of 2.5 + 2.5 kW. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "2.5 + 2.5 kW"],
      ["Outdoor unit", "MXZ-2HA40VF"],
    ],
    alt: "Mitsubishi Electric MXZ-2HA40VF Dual Split (2× 2.5 kW) multi-split air conditioning set",
  }),
  item({
    id: "mitsubishi-mxz-2ha40vf-hr25-hr35",
    name: "Mitsubishi Electric MXZ-2HA40VF Dual Split (2.5 + 3.5 kW)",
    category: "multi-split-systems",
    price: 1783,
    includes: "equipment",
    short:
      "A two-room multi-split set (2.5 + 3.5 kW) on a single MXZ-2HA40VF outdoor unit.",
    full: "The Mitsubishi Electric MXZ-2HA40VF Dual Split (2.5 + 3.5 kW) cools two rooms from a single MXZ-2HA40VF outdoor unit, with indoor units of 2.5 + 3.5 kW. The set delivers 4.0 kW of cooling and 4.3 kW of heating. It uses R32 refrigerant and is rated energy class A++. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "2.5 + 3.5 kW"],
      ["Outdoor unit", "MXZ-2HA40VF"],
      ["Cooling capacity", "4.0 kW"],
      ["Heating capacity", "4.3 kW"],
      ["Energy class", "A++"],
      ["Refrigerant", "R32"],
    ],
    alt: "Mitsubishi Electric MXZ-2HA40VF Dual Split (2.5 + 3.5 kW) multi-split air conditioning set",
  }),
  item({
    id: "mitsubishi-mxz-2f42vf-ln25-ln35",
    name: "Mitsubishi Electric Kirigamine MXZ-2F42VF Dual Split (LN25 + LN35)",
    category: "multi-split-systems",
    price: 2439,
    includes: "equipment",
    short:
      "A two-room multi-split set (Kirigamine Style 2.5 + 3.5 kW) on a single MXZ-2F42VF outdoor unit.",
    full: "The Mitsubishi Electric Kirigamine MXZ-2F42VF Dual Split (LN25 + LN35) cools two rooms from a single MXZ-2F42VF outdoor unit, with indoor units of Kirigamine Style 2.5 + 3.5 kW. The set delivers 4.2 kW of cooling. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "Kirigamine Style 2.5 + 3.5 kW"],
      ["Outdoor unit", "MXZ-2F42VF"],
      ["Cooling capacity", "4.2 kW"],
    ],
    alt: "Mitsubishi Electric Kirigamine MXZ-2F42VF Dual Split (LN25 + LN35) multi-split air conditioning set",
  }),
  item({
    id: "gree-u-crown-dual-9-9",
    name: "Gree U-Crown Dual Split GWHD(14)NK6OO (9,000 + 9,000 BTU)",
    category: "multi-split-systems",
    price: 1465,
    includes: "equipment",
    short:
      "A two-room multi-split set (9,000 + 9,000 BTU) on a single GWHD(14)NK6OO outdoor unit.",
    full: "The Gree U-Crown Dual Split GWHD(14)NK6OO (9,000 + 9,000 BTU) cools two rooms from a single GWHD(14)NK6OO outdoor unit, with indoor units of 9,000 + 9,000 BTU. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "9,000 + 9,000 BTU"],
      ["Outdoor unit", "GWHD(14)NK6OO"],
    ],
    alt: "Gree U-Crown Dual Split GWHD(14)NK6OO (9,000 + 9,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "gree-amber-dual-9-12",
    name: "Gree Amber Dual Split GWHD14 (9,000 + 12,000 BTU)",
    category: "multi-split-systems",
    price: 1305,
    includes: "equipment",
    short:
      "A two-room multi-split set (9,000 + 12,000 BTU) on a single GWHD14 outdoor unit.",
    full: "The Gree Amber Dual Split GWHD14 (9,000 + 12,000 BTU) cools two rooms from a single GWHD14 outdoor unit, with indoor units of 9,000 + 12,000 BTU. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "9,000 + 12,000 BTU"],
      ["Outdoor unit", "GWHD14"],
    ],
    alt: "Gree Amber Dual Split GWHD14 (9,000 + 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "lg-mu2r15-cassette-9-9",
    name: "LG Dual Split Cassette MU2R15 (9,000 + 9,000 BTU)",
    category: "multi-split-systems",
    price: 1582,
    includes: "equipment",
    short:
      "A two-room multi-split set (9,000 + 9,000 BTU cassette) on a single MU2R15 outdoor unit.",
    full: "The LG Dual Split Cassette MU2R15 (9,000 + 9,000 BTU) cools two rooms from a single MU2R15 outdoor unit, with indoor units of 9,000 + 9,000 BTU cassette. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "9,000 + 9,000 BTU cassette"],
      ["Outdoor unit", "MU2R15"],
    ],
    alt: "LG Dual Split Cassette MU2R15 (9,000 + 9,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "lg-mu2r15-cassette-9-12",
    name: "LG Dual Split Cassette MU2R15 (9,000 + 12,000 BTU)",
    category: "multi-split-systems",
    price: 1633,
    includes: "equipment",
    short:
      "A two-room multi-split set (9,000 + 12,000 BTU cassette) on a single MU2R15 outdoor unit.",
    full: "The LG Dual Split Cassette MU2R15 (9,000 + 12,000 BTU) cools two rooms from a single MU2R15 outdoor unit, with indoor units of 9,000 + 12,000 BTU cassette. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "9,000 + 12,000 BTU cassette"],
      ["Outdoor unit", "MU2R15"],
    ],
    alt: "LG Dual Split Cassette MU2R15 (9,000 + 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "lg-mu2r17-cassette-12-12",
    name: "LG Dual Split Cassette MU2R17 (12,000 + 12,000 BTU)",
    category: "multi-split-systems",
    price: 1711,
    includes: "equipment",
    short:
      "A two-room multi-split set (12,000 + 12,000 BTU cassette) on a single MU2R17 outdoor unit.",
    full: "The LG Dual Split Cassette MU2R17 (12,000 + 12,000 BTU) cools two rooms from a single MU2R17 outdoor unit, with indoor units of 12,000 + 12,000 BTU cassette. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "12,000 + 12,000 BTU cassette"],
      ["Outdoor unit", "MU2R17"],
    ],
    alt: "LG Dual Split Cassette MU2R17 (12,000 + 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "lg-mu3r19-cassette-9-9-9",
    name: "LG Triple Split Cassette MU3R19 (3× 9,000 BTU)",
    category: "multi-split-systems",
    price: 2247,
    includes: "equipment",
    short:
      "A three-room multi-split set (9,000 + 9,000 + 9,000 BTU cassette) on a single MU3R19 outdoor unit.",
    full: "The LG Triple Split Cassette MU3R19 (3× 9,000 BTU) cools three rooms from a single MU3R19 outdoor unit, with indoor units of 9,000 + 9,000 + 9,000 BTU cassette. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "9,000 + 9,000 + 9,000 BTU cassette"],
      ["Outdoor unit", "MU3R19"],
    ],
    alt: "LG Triple Split Cassette MU3R19 (3× 9,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "lg-mu3r19-cassette-9-9-12",
    name: "LG Triple Split Cassette MU3R19 (9,000 + 9,000 + 12,000 BTU)",
    category: "multi-split-systems",
    price: 2299,
    includes: "equipment",
    short:
      "A three-room multi-split set (9,000 + 9,000 + 12,000 BTU cassette) on a single MU3R19 outdoor unit.",
    full: "The LG Triple Split Cassette MU3R19 (9,000 + 9,000 + 12,000 BTU) cools three rooms from a single MU3R19 outdoor unit, with indoor units of 9,000 + 9,000 + 12,000 BTU cassette. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "9,000 + 9,000 + 12,000 BTU cassette"],
      ["Outdoor unit", "MU3R19"],
    ],
    alt: "LG Triple Split Cassette MU3R19 (9,000 + 9,000 + 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "lg-mu3r21-cassette-9-12-12",
    name: "LG Triple Split Cassette MU3R21 (9,000 + 12,000 + 12,000 BTU)",
    category: "multi-split-systems",
    price: 2441,
    includes: "equipment",
    short:
      "A three-room multi-split set (9,000 + 12,000 + 12,000 BTU cassette) on a single MU3R21 outdoor unit.",
    full: "The LG Triple Split Cassette MU3R21 (9,000 + 12,000 + 12,000 BTU) cools three rooms from a single MU3R21 outdoor unit, with indoor units of 9,000 + 12,000 + 12,000 BTU cassette. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "9,000 + 12,000 + 12,000 BTU cassette"],
      ["Outdoor unit", "MU3R21"],
    ],
    alt: "LG Triple Split Cassette MU3R21 (9,000 + 12,000 + 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "lg-mu4r25-cassette-9-9-9-9",
    name: "LG Quad Split Cassette MU4R25 (4× 9,000 BTU)",
    category: "multi-split-systems",
    price: 2988,
    includes: "equipment",
    short:
      "A four-room multi-split set (4× 9,000 BTU cassette) on a single MU4R25 outdoor unit.",
    full: "The LG Quad Split Cassette MU4R25 (4× 9,000 BTU) cools four rooms from a single MU4R25 outdoor unit, with indoor units of 4× 9,000 BTU cassette. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "4× 9,000 BTU cassette"],
      ["Outdoor unit", "MU4R25"],
    ],
    alt: "LG Quad Split Cassette MU4R25 (4× 9,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "lg-mu4r25-cassette-12-12-12",
    name: "LG Triple Split Cassette MU4R25 (3× 12,000 BTU)",
    category: "multi-split-systems",
    price: 2686,
    includes: "equipment",
    short:
      "A three-room multi-split set (12,000 + 12,000 + 12,000 BTU cassette) on a single MU4R25 outdoor unit.",
    full: "The LG Triple Split Cassette MU4R25 (3× 12,000 BTU) cools three rooms from a single MU4R25 outdoor unit, with indoor units of 12,000 + 12,000 + 12,000 BTU cassette. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "12,000 + 12,000 + 12,000 BTU cassette"],
      ["Outdoor unit", "MU4R25"],
    ],
    alt: "LG Triple Split Cassette MU4R25 (3× 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "midea-xtreme-save-pro-m2o-18",
    name: "Midea Xtreme Save Pro Dual Split M2O-18FN8-Q (2× Blanc-PRO 27)",
    category: "multi-split-systems",
    price: 2121,
    includes: "equipment",
    short:
      "A two-room multi-split set (2× Blanc-PRO 27) on a single M2O-18FN8-Q outdoor unit.",
    full: "The Midea Xtreme Save Pro Dual Split M2O-18FN8-Q (2× Blanc-PRO 27) cools two rooms from a single M2O-18FN8-Q outdoor unit, with indoor units of 2× Blanc-PRO 27. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "2× Blanc-PRO 27"],
      ["Outdoor unit", "M2O-18FN8-Q"],
    ],
    alt: "Midea Xtreme Save Pro Dual Split M2O-18FN8-Q (2× Blanc-PRO 27) multi-split air conditioning set",
  }),
  item({
    id: "daikin-comfora-trio-3mxm40a",
    name: "Daikin Comfora Trio Split 3MXM40A (FTXP20N + 2× FTXP25N)",
    category: "multi-split-systems",
    price: 3954,
    includes: "equipment",
    short:
      "A three-room multi-split set (FTXP20N + 2× FTXP25N) on a single 3MXM40A outdoor unit.",
    full: "The Daikin Comfora Trio Split 3MXM40A (FTXP20N + 2× FTXP25N) cools three rooms from a single 3MXM40A outdoor unit, with indoor units of FTXP20N + 2× FTXP25N. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "FTXP20N + 2× FTXP25N"],
      ["Outdoor unit", "3MXM40A"],
    ],
    alt: "Daikin Comfora Trio Split 3MXM40A (FTXP20N + 2× FTXP25N) multi-split air conditioning set",
  }),
  item({
    id: "daikin-perfera-3-room-3mxm40a",
    name: "Daikin Perfera 3-Room Split 3MXM40A (CTXM15R + FTXM20R + FTXM35R)",
    category: "multi-split-systems",
    price: 8993,
    includes: "equipment",
    short:
      "A three-room multi-split set (1.5 + 2.0 + 3.5 kW) on a single 3MXM40A outdoor unit.",
    full: "The Daikin Perfera 3-Room Split 3MXM40A (CTXM15R + FTXM20R + FTXM35R) cools three rooms from a single 3MXM40A outdoor unit, with indoor units of 1.5 + 2.0 + 3.5 kW. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "1.5 + 2.0 + 3.5 kW"],
      ["Outdoor unit", "3MXM40A"],
    ],
    alt: "Daikin Perfera 3-Room Split 3MXM40A (CTXM15R + FTXM20R + FTXM35R) multi-split air conditioning set",
  }),
  item({
    id: "daikin-perfera-5-room-5mxm90a",
    name: "Daikin Perfera 5-Room Split 5MXM90A",
    category: "multi-split-systems",
    price: 14990,
    includes: "equipment",
    short:
      "A five-room multi-split set on a single 5MXM90A outdoor unit.",
    full: "The Daikin Perfera 5-Room Split 5MXM90A cools five rooms from a single 5MXM90A outdoor unit. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "5 rooms"],
      ["Outdoor unit", "5MXM90A"],
    ],
    alt: "Daikin Perfera 5-Room Split 5MXM90A multi-split air conditioning set",
  }),
  item({
    id: "gree-amber-dual-12-12",
    name: "Gree Amber Dual Split GWHD18NK6KO (12,000 + 12,000 BTU)",
    category: "multi-split-systems",
    price: 1425,
    includes: "equipment",
    short:
      "A two-room multi-split set (12,000 + 12,000 BTU) on a single GWHD18NK6KO outdoor unit.",
    full: "The Gree Amber Dual Split GWHD18NK6KO (12,000 + 12,000 BTU) cools two rooms from a single GWHD18NK6KO outdoor unit, with indoor units of 12,000 + 12,000 BTU. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "12,000 + 12,000 BTU"],
      ["Outdoor unit", "GWHD18NK6KO"],
    ],
    alt: "Gree Amber Dual Split GWHD18NK6KO (12,000 + 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "panasonic-etherea-white-7-9-cu-2z35tbe",
    name: "Panasonic Etherea White Dual Split CU-2Z35TBE (7,000 + 9,000 BTU)",
    category: "multi-split-systems",
    price: 1385,
    includes: "equipment",
    short:
      "A two-room multi-split set (7,000 + 9,000 BTU) on a single CU-2Z35TBE outdoor unit.",
    full: "The Panasonic Etherea White Dual Split CU-2Z35TBE (7,000 + 9,000 BTU) cools two rooms from a single CU-2Z35TBE outdoor unit, with indoor units of 7,000 + 9,000 BTU. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "7,000 + 9,000 BTU"],
      ["Outdoor unit", "CU-2Z35TBE"],
    ],
    alt: "Panasonic Etherea White Dual Split CU-2Z35TBE (7,000 + 9,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "panasonic-etherea-silver-7-7-cu-2z35tbe",
    name: "Panasonic Etherea Silver Dual Split CU-2Z35TBE (7,000 + 7,000 BTU)",
    category: "multi-split-systems",
    price: 1465,
    includes: "equipment",
    short:
      "A two-room multi-split set (7,000 + 7,000 BTU) on a single CU-2Z35TBE outdoor unit.",
    full: "The Panasonic Etherea Silver Dual Split CU-2Z35TBE (7,000 + 7,000 BTU) cools two rooms from a single CU-2Z35TBE outdoor unit, with indoor units of 7,000 + 7,000 BTU. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "7,000 + 7,000 BTU"],
      ["Outdoor unit", "CU-2Z35TBE"],
    ],
    alt: "Panasonic Etherea Silver Dual Split CU-2Z35TBE (7,000 + 7,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "panasonic-etherea-dark-7-12-cu-2z35tbe",
    name: "Panasonic Etherea Dark Dual Split CU-2Z35TBE (7,000 + 12,000 BTU)",
    category: "multi-split-systems",
    price: 1450,
    includes: "equipment",
    short:
      "A two-room multi-split set (7,000 + 12,000 BTU) on a single CU-2Z35TBE outdoor unit.",
    full: "The Panasonic Etherea Dark Dual Split CU-2Z35TBE (7,000 + 12,000 BTU) cools two rooms from a single CU-2Z35TBE outdoor unit, with indoor units of 7,000 + 12,000 BTU. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "7,000 + 12,000 BTU"],
      ["Outdoor unit", "CU-2Z35TBE"],
    ],
    alt: "Panasonic Etherea Dark Dual Split CU-2Z35TBE (7,000 + 12,000 BTU) multi-split air conditioning set",
  }),
  item({
    id: "panasonic-mtz16-set-cu-2z35tbe",
    name: "Panasonic Dual Split CU-2Z35TBE (2× CS-MTZ16WKE)",
    category: "multi-split-systems",
    price: 2399,
    includes: "equipment",
    short:
      "A two-room multi-split set (2× CS-MTZ16WKE) on a single CU-2Z35TBE outdoor unit.",
    full: "The Panasonic Dual Split CU-2Z35TBE (2× CS-MTZ16WKE) cools two rooms from a single CU-2Z35TBE outdoor unit, with indoor units of 2× CS-MTZ16WKE. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "2× CS-MTZ16WKE"],
      ["Outdoor unit", "CU-2Z35TBE"],
    ],
    alt: "Panasonic Dual Split CU-2Z35TBE (2× CS-MTZ16WKE) multi-split air conditioning set",
  }),
  item({
    id: "panasonic-etherea-duo-2x-z20-cu-2z35tbe",
    name: "Panasonic Etherea Duo Split CU-2Z35TBE (2× CS-Z20ZKEW)",
    category: "multi-split-systems",
    price: 2902,
    includes: "equipment",
    short:
      "A two-room multi-split set (2× CS-Z20ZKEW) on a single CU-2Z35TBE outdoor unit.",
    full: "The Panasonic Etherea Duo Split CU-2Z35TBE (2× CS-Z20ZKEW) cools two rooms from a single CU-2Z35TBE outdoor unit, with indoor units of 2× CS-Z20ZKEW. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "2× CS-Z20ZKEW"],
      ["Outdoor unit", "CU-2Z35TBE"],
    ],
    alt: "Panasonic Etherea Duo Split CU-2Z35TBE (2× CS-Z20ZKEW) multi-split air conditioning set",
  }),
  item({
    id: "hisense-hi-comfort-dual-9-9-2amw35u4rgc",
    name: "Hisense Hi Comfort Dual Split 2AMW35U4RGC (2× 9,000 BTU)",
    category: "multi-split-systems",
    price: 879,
    includes: "equipment",
    short:
      "A two-room multi-split set (2× 9,000 BTU) on a single 2AMW35U4RGC outdoor unit.",
    full: "The Hisense Hi Comfort Dual Split 2AMW35U4RGC (2× 9,000 BTU) cools two rooms from a single 2AMW35U4RGC outdoor unit, with indoor units of 2× 9,000 BTU. The set delivers 2× 2.6 kW of cooling and 2× 2.7 kW of heating. It uses R32 refrigerant and is rated energy class A++ (cooling) / A+ (heating). It has Wi-Fi control. Each room gets its own indoor unit with individual control.",
    specs: [
      ["Type", "Multi-split air conditioning set"],
      ["Configuration", "2× 9,000 BTU"],
      ["Outdoor unit", "2AMW35U4RGC"],
      ["Cooling capacity", "2× 2.6 kW"],
      ["Heating capacity", "2× 2.7 kW"],
      ["Energy class", "A++ (cooling) / A+ (heating)"],
      ["Refrigerant", "R32"],
    ],
    alt: "Hisense Hi Comfort Dual Split 2AMW35U4RGC (2× 9,000 BTU) multi-split air conditioning set",
  }),
  // ─────────────── Window AC Units ───────────────
  item({
    id: "daitsu-window-9000-btu-inverter",
    name: "Daitsu Window Air Conditioner 9000 BTU Inverter",
    category: "window-ac-units",
    price: 821,
    includes: "plug-and-play",
    short:
      "A 2.7 kW (9,000 BTU/h) window air conditioner.",
    full: "The Daitsu Window Air Conditioner 9000 BTU Inverter is a window air conditioner delivering 2.7 kW (9,000 BTU/h) of cooling. It uses R32 refrigerant. It has DC inverter technology. It fits a window opening as a single self-contained unit, with no refrigerant pipework to install.",
    specs: [
      ["Type", "Window air conditioner"],
      ["Cooling capacity", "2.7 kW (9,000 BTU/h)"],
      ["Refrigerant", "R32"],
      ["Power supply", "Single-phase"],
    ],
    alt: "Daitsu Window Air Conditioner 9000 BTU Inverter window air conditioner",
  }),
  item({
    id: "daitsu-window-12000-btu-inverter",
    name: "Daitsu Window Air Conditioner 12000 BTU Inverter",
    category: "window-ac-units",
    price: 994,
    includes: "plug-and-play",
    short:
      "A 3.65 kW (12,000 BTU/h) window air conditioner.",
    full: "The Daitsu Window Air Conditioner 12000 BTU Inverter is a window air conditioner delivering 3.65 kW (12,000 BTU/h) of cooling. It uses R32 refrigerant. It has DC inverter technology. It fits a window opening as a single self-contained unit, with no refrigerant pipework to install.",
    specs: [
      ["Type", "Window air conditioner"],
      ["Cooling capacity", "3.65 kW (12,000 BTU/h)"],
      ["Refrigerant", "R32"],
      ["Power supply", "Single-phase"],
    ],
    alt: "Daitsu Window Air Conditioner 12000 BTU Inverter window air conditioner",
  }),
  item({
    id: "cecotec-windowclima-8900-inverter",
    name: "Cecotec WindowClima 8900 Inverter",
    category: "window-ac-units",
    price: 599,
    includes: "plug-and-play",
    short:
      "A 2.6 kW (9,000 BTU/h) window air conditioner for rooms up to 22 m².",
    full: "The Cecotec WindowClima 8900 Inverter is a window air conditioner delivering 2.6 kW (9,000 BTU/h) of cooling. It suits rooms up to 22 m². It uses R290 refrigerant and is rated energy class A. It has inverter technology, touch control and an LED display, and a remote control. It fits a window opening as a single self-contained unit, with no refrigerant pipework to install.",
    specs: [
      ["Type", "Window air conditioner"],
      ["Cooling capacity", "2.6 kW (9,000 BTU/h)"],
      ["Room size", "Up to 22 m²"],
      ["Energy class", "A"],
      ["Refrigerant", "R290"],
      ["Airflow", "390 m³/h"],
      ["Dehumidification", "Up to 28.8 L/day"],
      ["Timer", "24-hour"],
    ],
    alt: "Cecotec WindowClima 8900 Inverter window air conditioner",
  }),
  item({
    id: "mundoclima-muvr-12-h10",
    name: "Mundoclima MUVR-12-H10 Window Air Conditioner",
    category: "window-ac-units",
    price: 819,
    includes: "plug-and-play",
    short:
      "A 3.52 kW window air conditioner for rooms of 27–35 m² that both cools and heats.",
    full: "The Mundoclima MUVR-12-H10 Window Air Conditioner is a window air conditioner delivering 3.52 kW of cooling and 3.52 kW of heating. It suits rooms of 27–35 m². It uses R32 refrigerant. It fits a window opening as a single self-contained unit, with no refrigerant pipework to install.",
    specs: [
      ["Type", "Window air conditioner"],
      ["Cooling capacity", "3.52 kW"],
      ["Heating capacity", "3.52 kW"],
      ["Room size", "27–35 m²"],
      ["Refrigerant", "R32"],
      ["Voltage", "230 V"],
    ],
    alt: "Mundoclima MUVR-12-H10 Window Air Conditioner window air conditioner",
  }),
  item({
    id: "mundoclima-muvr-09-c9",
    name: "Mundoclima MUVR-09-C9 Window Air Conditioner",
    category: "window-ac-units",
    price: 1038,
    includes: "plug-and-play",
    short:
      "A 2.7 kW window air conditioner for rooms up to 25 m².",
    full: "The Mundoclima MUVR-09-C9 Window Air Conditioner is a window air conditioner delivering 2.7 kW of cooling. It suits rooms up to 25 m². It uses R32 refrigerant. This is a cooling-only model. It fits a window opening as a single self-contained unit, with no refrigerant pipework to install.",
    specs: [
      ["Type", "Window air conditioner"],
      ["Cooling capacity", "2.7 kW"],
      ["Room size", "Up to 25 m²"],
      ["Refrigerant", "R32"],
      ["Voltage", "230 V"],
    ],
    alt: "Mundoclima MUVR-09-C9 Window Air Conditioner window air conditioner",
  }),
  // ─────────────── Portable Air Conditioners ───────────────
  item({
    id: "delonghi-pinguino-pac-el112-cst",
    name: "De'Longhi Pinguino PAC EL112 CST",
    category: "portable-air-conditioners",
    price: 850,
    includes: "plug-and-play",
    short:
      "A 11,000 BTU/h portable air conditioner.",
    full: "The De'Longhi Pinguino PAC EL112 CST is a portable monobloc air conditioner delivering 11,000 BTU/h of cooling. It is rated energy class A+ and runs at Max. 63 dB(A). It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "11,000 BTU/h"],
      ["Energy class", "A+"],
      ["Noise level", "Max. 63 dB(A)"],
    ],
    alt: "De'Longhi Pinguino PAC EL112 CST portable air conditioner",
  }),
  item({
    id: "daitsu-apd-12x",
    name: "Daitsu APD-12X Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 395,
    includes: "plug-and-play",
    short:
      "Daitsu APD-12X Portable Air Conditioner: a 3.4 kW (12,000 BTU/h) portable air conditioner.",
    full: "The Daitsu APD-12X Portable Air Conditioner is a portable monobloc air conditioner delivering 3.4 kW (12,000 BTU/h) of cooling. It has a window kit. It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "3.4 kW (12,000 BTU/h)"],
    ],
    alt: "Daitsu APD-12X Portable Air Conditioner portable air conditioner",
  }),
  item({
    id: "daitsu-alisios-premium-apd12fcx",
    name: "Daitsu Alisios Premium APD12FCX Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 439,
    includes: "plug-and-play",
    short:
      "A 12,000 BTU/h portable air conditioner that both cools and heats, with Wi-Fi control.",
    full: "The Daitsu Alisios Premium APD12FCX Portable Air Conditioner is a portable monobloc air conditioner delivering 12,000 BTU/h of cooling. It has Wi-Fi control. It both cools and heats. It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "12,000 BTU/h"],
    ],
    alt: "Daitsu Alisios Premium APD12FCX Portable Air Conditioner portable air conditioner",
  }),
  item({
    id: "htw-htwpb035p41wf",
    name: "HTW HTWPB035P41WF Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 294,
    includes: "plug-and-play",
    short:
      "A 3.5 kW portable air conditioner that both cools and heats, with Wi-Fi control.",
    full: "The HTW HTWPB035P41WF Portable Air Conditioner is a portable monobloc air conditioner delivering 3.5 kW of cooling. It has Wi-Fi control and an LED display. It both cools and heats. It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "3.5 kW"],
    ],
    alt: "HTW HTWPB035P41WF Portable Air Conditioner portable air conditioner",
  }),
  item({
    id: "htw-htw-pb-026p41wf",
    name: "HTW HTW-PB-026P41WF Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 259,
    includes: "plug-and-play",
    short:
      "A 2.6 kW portable air conditioner that both cools and heats, with Wi-Fi control.",
    full: "The HTW HTW-PB-026P41WF Portable Air Conditioner is a portable monobloc air conditioner delivering 2.6 kW of cooling. It runs at 55 dB(A). It has Wi-Fi control and a window kit. It both cools and heats. It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "2.6 kW"],
      ["Noise level", "55 dB(A)"],
    ],
    alt: "HTW HTW-PB-026P41WF Portable Air Conditioner portable air conditioner",
  }),
  item({
    id: "aeg-chillflex-pro-axp34u338cw",
    name: "AEG ChillFlex Pro AXP34U338CW",
    category: "portable-air-conditioners",
    price: 1599,
    includes: "plug-and-play",
    short:
      "AEG ChillFlex Pro AXP34U338CW: a 3.4 kW (12,000 BTU/h) portable air conditioner.",
    full: "The AEG ChillFlex Pro AXP34U338CW is a portable monobloc air conditioner delivering 3.4 kW (12,000 BTU/h) of cooling. It is rated energy class A and runs at Max. 64 dB(A). It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "3.4 kW (12,000 BTU/h)"],
      ["Energy class", "A"],
      ["Noise level", "Max. 64 dB(A)"],
    ],
    alt: "AEG ChillFlex Pro AXP34U338CW portable air conditioner",
  }),
  item({
    id: "trotec-pac-3500-sh",
    name: "Trotec PAC 3500 SH Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 600,
    includes: "plug-and-play",
    short:
      "A 3.5 kW (12,000 BTU/h) portable air conditioner for rooms up to 46 m².",
    full: "The Trotec PAC 3500 SH Portable Air Conditioner is a portable monobloc air conditioner delivering 3.5 kW (12,000 BTU/h) of cooling. It suits rooms up to 46 m². It is rated energy class A. It has a heating function (COP 2.8). It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "3.5 kW (12,000 BTU/h)"],
      ["Room size", "Up to 46 m²"],
      ["Energy class", "A"],
    ],
    alt: "Trotec PAC 3500 SH Portable Air Conditioner portable air conditioner",
  }),
  item({
    id: "inventor-magic-12000-m3ghp290-12",
    name: "Inventor Magic M3GHP290-12 Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 419,
    includes: "plug-and-play",
    short:
      "A 3.5 kW (12,000 BTU/h) portable air conditioner.",
    full: "The Inventor Magic M3GHP290-12 Portable Air Conditioner is a portable monobloc air conditioner delivering 3.5 kW (12,000 BTU/h) of cooling. It is rated energy class A. It has a heating function, a dehumidifier mode, a window kit, and a 24-hour timer. It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "3.5 kW (12,000 BTU/h)"],
      ["Energy class", "A"],
    ],
    alt: "Inventor Magic M3GHP290-12 Portable Air Conditioner portable air conditioner",
  }),
  item({
    id: "inventor-magic-9000-m3gco290-09",
    name: "Inventor Magic M3GCO290-09 Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 329,
    includes: "plug-and-play",
    short:
      "A 2.6 kW (9,000 BTU/h) portable air conditioner.",
    full: "The Inventor Magic M3GCO290-09 Portable Air Conditioner is a portable monobloc air conditioner delivering 2.6 kW (9,000 BTU/h) of cooling. It has a window kit. It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "2.6 kW (9,000 BTU/h)"],
    ],
    alt: "Inventor Magic M3GCO290-09 Portable Air Conditioner portable air conditioner",
  }),
  item({
    id: "mundoclima-mupo-07-c16",
    name: "Mundoclima MUPO-07-C16 Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 289,
    includes: "plug-and-play",
    short:
      "A 2.0 kW (7,000 BTU/h) portable air conditioner, with Wi-Fi control.",
    full: "The Mundoclima MUPO-07-C16 Portable Air Conditioner is a portable monobloc air conditioner delivering 2.0 kW (7,000 BTU/h) of cooling. It has Wi-Fi control. It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "2.0 kW (7,000 BTU/h)"],
    ],
    alt: "Mundoclima MUPO-07-C16 Portable Air Conditioner portable air conditioner",
  }),
  // ─────────────── Dehumidifiers ───────────────
  item({
    id: "delonghi-tasciugo-ariadry-light-dns80",
    name: "De'Longhi Tasciugo AriaDry Light DNS80",
    category: "dehumidifiers",
    price: 290,
    includes: "plug-and-play",
    short:
      "A quiet zeolite dehumidifier removing up to 7.5 litres a day, with a 2.8-litre tank.",
    full: "The De'Longhi Tasciugo AriaDry Light DNS80 uses zeolite technology to remove up to 7.5 litres of moisture a day without a compressor, so it runs quietly. The 2.8-litre tank collects the water, and the unit is portable for use wherever damp is a problem.",
    specs: [
      ["Type", "Dehumidifier with zeolite technology"],
      ["Dehumidification capacity", "7.5 L/24h"],
      ["Water tank", "2.8 L"],
      ["Noise level", "48 dB(A)"],
    ],
    alt: "De'Longhi Tasciugo AriaDry Light DNS80 dehumidifier",
  }),
  item({
    id: "comfee-mddp-50den7",
    name: "Comfee MDDP-50DEN7 Dehumidifier",
    category: "dehumidifiers",
    price: 190,
    includes: "plug-and-play",
    short:
      "A 50-litre-per-day compressor dehumidifier for rooms up to 100 m², with a 6-litre tank.",
    full: "The Comfee MDDP-50DEN7 removes up to 50 litres of moisture a day and suits rooms up to 100 m² (250 m³). Its 6-litre tank collects the water and the unit runs on a standard 240 V supply at 850 W.",
    specs: [
      ["Type", "Compressor dehumidifier"],
      ["Dehumidification capacity", "50 L/24h"],
      ["Room size", "Up to 100 m² (250 m³)"],
      ["Water tank", "6 L"],
      ["Power", "850 W"],
    ],
    alt: "Comfee MDDP-50DEN7 Dehumidifier dehumidifier",
  }),
  item({
    id: "inventor-eva-ii-pro-20l",
    name: "Inventor EVA II Pro 20L Dehumidifier",
    category: "dehumidifiers",
    price: 249,
    includes: "plug-and-play",
    short:
      "A 20-litre-per-day dehumidifier with a digital humidity display, continuous drain option and R290 refrigerant.",
    full: "The Inventor EVA II Pro removes up to 20 litres of moisture a day and shows the room humidity on a digital display with a programmable target. A continuous drain option routes water straight to a sink, and it runs on R290 refrigerant at 38 dB.",
    specs: [
      ["Type", "Compressor dehumidifier"],
      ["Dehumidification capacity", "20 L/24h"],
      ["Refrigerant", "R290"],
      ["Noise level", "38 dB(A)"],
      ["Voltage", "220–240 V / 50 Hz"],
    ],
    alt: "Inventor EVA II Pro 20L Dehumidifier dehumidifier",
  }),
  item({
    id: "trotec-ttk-70-e",
    name: "Trotec TTK 70 E Dehumidifier",
    category: "dehumidifiers",
    price: 127,
    includes: "plug-and-play",
    short:
      "A 20-litre-per-day dehumidifier with a hygrostat-controlled automatic mode and a continuous drain connection.",
    full: "The Trotec TTK 70 E removes up to 20 litres of moisture a day and switches itself on and off automatically via its hygrostat once the target humidity is set on the digital display. A hose connection allows continuous drainage so the tank never needs emptying.",
    specs: [
      ["Type", "Compressor dehumidifier"],
      ["Dehumidification capacity", "20 L/24h"],
      ["Controls", "Hygrostat with digital display"],
      ["Drainage", "Continuous drain hose connection"],
    ],
    alt: "Trotec TTK 70 E Dehumidifier dehumidifier",
  }),
  item({
    id: "delonghi-tasciugo-ariadry-light-dns65",
    name: "De'Longhi Tasciugo AriaDry Light DNS65",
    category: "dehumidifiers",
    price: 250,
    includes: "plug-and-play",
    short:
      "A quiet zeolite dehumidifier removing up to 6 litres a day, with an ioniser and a 2.8-litre tank.",
    full: "The De'Longhi Tasciugo AriaDry Light DNS65 removes up to 6 litres of moisture a day using zeolite technology, with no compressor, and suits rooms up to 75 m³. It has an ioniser, a swing function and a timer, and the 2.8-litre tank collects the water.",
    specs: [
      ["Type", "Dehumidifier with zeolite technology"],
      ["Dehumidification capacity", "6 L/24h"],
      ["Room size", "Up to 75 m³"],
      ["Water tank", "2.8 L"],
      ["Noise level", "Max. 48 dB(A)"],
      ["Voltage", "220–240 V"],
    ],
    alt: "De'Longhi Tasciugo AriaDry Light DNS65 dehumidifier",
  }),
  // ─────────────── Smart Thermostats ───────────────
  item({
    id: "honeywell-home-t6r",
    name: "Honeywell Home T6R Wireless Smart Thermostat",
    category: "smart-thermostats",
    price: 238,
    includes: "plug-and-play",
    short:
      "A wireless Wi-Fi room thermostat with a receiver box, touchscreen and 7-day scheduling.",
    full: "The Honeywell Home T6R is a wireless smart thermostat that pairs with its receiver box at the boiler, so the thermostat itself can sit anywhere in the room. It connects over Wi-Fi for app control, has a touchscreen and runs a 7-day schedule.",
    specs: [
      ["Type", "Wireless smart thermostat with receiver box"],
      ["Connectivity", "Wi-Fi"],
      ["Display", "Touchscreen display"],
      ["Control", "App, 7-day schedule"],
    ],
    alt: "Honeywell Home T6R Wireless Smart Thermostat smart thermostat",
  }),
  item({
    id: "homematic-ip-wall-thermostat-hmip-wth-2",
    name: "Homematic IP Wall Thermostat HmIP-WTH-2",
    category: "smart-thermostats",
    price: 58,
    includes: "plug-and-play",
    short:
      "A wall thermostat with a humidity sensor that controls Homematic IP heating room by room.",
    full: "The Homematic IP HmIP-WTH-2 measures temperature and humidity where it matters — on the wall, not at the radiator — and controls Homematic IP radiator thermostats room by room. It supports up to three heating profiles with six phases each per day and works with the Homematic IP Access Point.",
    specs: [
      ["Type", "Wall thermostat with humidity sensor"],
      ["Connectivity", "Homematic IP wireless"],
      ["Control", "3 heating profiles, 6 phases per day"],
    ],
    alt: "Homematic IP Wall Thermostat HmIP-WTH-2 smart thermostat",
  }),
  item({
    id: "google-nest-learning-thermostat-3rd-gen-copper",
    name: "Google Nest Learning Thermostat 3rd Generation (Copper)",
    category: "smart-thermostats",
    price: 249,
    includes: "plug-and-play",
    short:
      "A learning thermostat that programmes itself from your routine, in a copper finish, with Wi-Fi and Google Home.",
    full: "The Google Nest Learning Thermostat (3rd generation) learns the temperatures you like and builds a schedule for you, turning itself down when the house is empty. This copper-finish model connects over Wi-Fi, works with Google Home and runs on 230 V.",
    specs: [
      ["Type", "Learning smart thermostat"],
      ["Connectivity", "Wi-Fi, Bluetooth"],
      ["Compatibility", "Google Home"],
      ["Voltage", "230 V"],
    ],
    alt: "Google Nest Learning Thermostat 3rd Generation (Copper) smart thermostat",
  }),
  item({
    id: "aqara-radiator-thermostat-e1",
    name: "Aqara Radiator Thermostat E1 (SRTS-A01)",
    category: "smart-thermostats",
    price: 40,
    includes: "plug-and-play",
    short:
      "A Zigbee smart radiator thermostat with app control and voice-assistant support, for M30 × 1.5 valves.",
    full: "The Aqara Radiator Thermostat E1 replaces a standard radiator valve and controls the room temperature from the app, with schedules and geofencing. It connects over Zigbee 3.0 via an Aqara hub and works with Apple HomeKit, Alexa and Google Assistant; adapters for Danfoss valves are included.",
    specs: [
      ["Type", "Smart radiator thermostat"],
      ["Connectivity", "Zigbee 3.0 (Aqara hub required)"],
      ["Compatibility", "Apple HomeKit, Alexa, Google Assistant"],
      ["Fitting", "M30 × 1.5, Danfoss RA/RAV/RAVL adapters included"],
    ],
    alt: "Aqara Radiator Thermostat E1 (SRTS-A01) smart thermostat",
  }),
  item({
    id: "fritz-dect-302",
    name: "AVM FRITZ!DECT 302 Smart Radiator Thermostat",
    category: "smart-thermostats",
    price: 57,
    includes: "plug-and-play",
    short:
      "A DECT smart radiator thermostat for the FRITZ!Box home network, with app control and frost protection.",
    full: "The AVM FRITZ!DECT 302 turns a radiator into a smart heater controlled from the FRITZ!Box app, with individual schedules and frost protection. It connects over DECT ULE to a FRITZ!Box and runs on three AAA batteries.",
    specs: [
      ["Type", "Smart radiator thermostat"],
      ["Connectivity", "DECT ULE (FRITZ!Box required)"],
      ["Control", "App, individual schedules, frost protection"],
      ["Power", "3 × AAA batteries"],
    ],
    alt: "AVM FRITZ!DECT 302 Smart Radiator Thermostat smart thermostat",
  }),
];
