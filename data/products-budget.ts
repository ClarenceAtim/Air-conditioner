/**
 * Budget cooling range (November 2026): portable air conditioners, window
 * units, fans, evaporative coolers, dehumidifiers and smart thermostats, all
 * under EUR 500. Every model is a real product with a price verified against
 * live retailer listings; specs are included only where verified.
 *
 * Product images live in /public/products/<id>.jpg.
 */
import type { CategorySlug, Product } from "./products";

/** Local product image path. Files live in /public/products/. */
const img = (id: string) => `/products/${id}.jpg`;

/** Date the catalogue was last refreshed (drives the "Newest" sort). */
const ADDED = "2026-11-20";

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

export const budgetProducts: Product[] = [
  // ─────────────── Portable Air Conditioners ───────────────
  item({
    id: "comfee-mpph-07crn7",
    name: "Comfee MPPH-07CRN7 Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 360,
    includes: "plug-and-play",
    short:
      "A compact 7,000 BTU/h portable air conditioner for rooms up to 25 m², with energy class A and R290 refrigerant.",
    full: "The Comfee MPPH-07CRN7 is a portable monobloc air conditioner delivering 7,000 BTU/h (2.0 kW) of cooling for rooms up to 25 m². It is rated energy class A and uses R290 natural refrigerant. It stands on castors and vents through a window hose, so it needs no fixed installation.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "7,000 BTU/h (2.0 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 25 m²"],
      ["Refrigerant", "R290"],
    ],
    alt: "Comfee MPPH-07CRN7 portable air conditioner",
  }),
  item({
    id: "comfee-mpph-09crn7",
    name: "Comfee MPPH-09CRN7 Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 290,
    includes: "plug-and-play",
    short:
      "A 9,000 BTU/h portable air conditioner for rooms up to 32 m², with a 65 dB(A) noise level and R290 refrigerant.",
    full: "The Comfee MPPH-09CRN7 cools rooms up to 32 m² with 9,000 BTU/h (2.6 kW) of cooling power. It runs on R290 refrigerant and is rated at 65 dB(A) sound power. The portable monobloc design rolls on castors and vents through a window hose.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "9,000 BTU/h (2.6 kW)"],
      ["Room size", "Up to 32 m²"],
      ["Noise level", "65 dB(A)"],
      ["Refrigerant", "R290"],
    ],
    alt: "Comfee MPPH-09CRN7 portable air conditioner",
  }),
  item({
    id: "comfee-mpph-08crn7",
    name: "Comfee MPPH-08CRN7 Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 399,
    includes: "plug-and-play",
    short:
      "An 8,000 BTU/h portable air conditioner for rooms up to 29 m², rated energy class A.",
    full: "The Comfee MPPH-08CRN7 is a 3-in-1 portable air conditioner that cools, ventilates and dehumidifies, with 8,000 BTU/h (2.3 kW) of cooling power for rooms up to 29 m² (78 m³). It is rated energy class A. The unit vents through a window hose and moves on castors.",
    specs: [
      ["Type", "Portable air conditioner"],
      ["Cooling capacity", "8,000 BTU/h (2.3 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 29 m² (78 m³)"],
    ],
    alt: "Comfee MPPH-08CRN7 portable air conditioner",
  }),
  item({
    id: "comfee-mppha-07crn7",
    name: "Comfee MPPHA-07CRN7 Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 224,
    includes: "plug-and-play",
    short:
      "A 7,000 BTU/h portable air conditioner for rooms up to 25 m², with energy class A and R290 refrigerant.",
    full: "The Comfee MPPHA-07CRN7 is a 3-in-1 portable air conditioner offering cooling, ventilation and dehumidification, with 7,000 BTU/h (2.0 kW) for rooms up to 25 m² (68 m³). It is rated energy class A and uses R290 refrigerant. A remote control and timer are included.",
    specs: [
      ["Type", "Portable air conditioner"],
      ["Cooling capacity", "7,000 BTU/h (2.0 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 25 m² (68 m³)"],
      ["Refrigerant", "R290"],
    ],
    alt: "Comfee MPPHA-07CRN7 portable air conditioner",
  }),
  item({
    id: "comfee-sognidoro-12e",
    name: "Comfee Sognidoro-12E Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 389,
    includes: "plug-and-play",
    short:
      "A 12,000 BTU/h portable air conditioner for rooms up to 43 m², with energy class A and R290 refrigerant.",
    full: "The Comfee Sognidoro-12E delivers 12,000 BTU/h (3.5 kW) of cooling for rooms up to 43 m² (117 m³). It is rated energy class A, runs on R290 refrigerant and is rated at 65 dB noise level. The box includes the exhaust hose, remote control and window attachment.",
    specs: [
      ["Type", "Portable air conditioner"],
      ["Cooling capacity", "12,000 BTU/h (3.5 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 43 m² (117 m³)"],
      ["Noise level", "65 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Comfee Sognidoro-12E portable air conditioner",
  }),
  item({
    id: "midea-silent-cool-26-pro",
    name: "Midea Silent Cool 26 Pro Portable Air Conditioner",
    category: "portable-air-conditioners",
    price: 343,
    includes: "plug-and-play",
    short:
      "A 9,000 BTU/h monobloc portable air conditioner rated at 57 dB, for rooms up to 25 m².",
    full: "The Midea Silent Cool 26 Pro is a monobloc portable air conditioner with 9,000 BTU/h (2,640 W) of cooling for rooms up to 25 m². It is rated energy class A, uses R290 refrigerant and is rated at 57 dB noise level. It cools, dehumidifies and ventilates, with a sleep mode and timer.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "9,000 BTU/h (2,640 W)"],
      ["Energy class", "A"],
      ["Room size", "Up to 25 m²"],
      ["Noise level", "57 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Midea Silent Cool 26 Pro portable air conditioner",
  }),
  item({
    id: "delonghi-pinguino-compact-paces72young",
    name: "De'Longhi Pinguino Compact PACES72YOUNG",
    category: "portable-air-conditioners",
    price: 460,
    includes: "plug-and-play",
    short:
      "De'Longhi's compact Pinguino portable air conditioner, with 8,300 BTU/h of cooling and R290 refrigerant.",
    full: "The De'Longhi Pinguino Compact PACES72YOUNG is a small-footprint portable air conditioner with 8,300 BTU/h (2.1 kW) of cooling power. It uses R290 natural refrigerant, dehumidifies up to 21 litres per day and has three fan speeds, with quieter cooling on the minimum speed. It is controlled from a soft-touch panel or the included remote.",
    specs: [
      ["Type", "Portable air conditioner"],
      ["Cooling capacity", "8,300 BTU/h (2.1 kW)"],
      ["Refrigerant", "R290"],
    ],
    alt: "De'Longhi Pinguino Compact PACES72YOUNG portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-compact-10-p",
    name: "Olimpia Splendid Dolceclima Compact 10 P",
    category: "portable-air-conditioners",
    price: 330,
    includes: "plug-and-play",
    short:
      "A 10,000 BTU/h monobloc portable air conditioner with energy class A and R290 refrigerant.",
    full: "The Olimpia Splendid Dolceclima Compact 10 P is a monobloc portable air conditioner with 10,000 BTU/h (2,640 W) of cooling power. It is rated energy class A, uses R290 refrigerant and is rated at 63 dB noise level.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "10,000 BTU/h (2,640 W)"],
      ["Energy class", "A"],
      ["Noise level", "63 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Compact 10 P portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-compact-10-mbb-wifi",
    name: "Olimpia Splendid Dolceclima Compact 10 MBB WiFi",
    category: "portable-air-conditioners",
    price: 323,
    includes: "plug-and-play",
    short:
      "A compact 10,000 BTU/h portable air conditioner with built-in Wi-Fi, energy class A and R290 refrigerant.",
    full: "The Dolceclima Compact 10 MBB WiFi is an ultra-compact monobloc portable air conditioner with 10,000 BTU/h (2.6 kW) of cooling power. It is rated energy class A, uses R290 refrigerant and is rated at 64 dB noise level. Built-in Wi-Fi lets you manage all functions from a smartphone via the OS Comfort app.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "10,000 BTU/h (2,600 W)"],
      ["Energy class", "A"],
      ["Noise level", "64 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Compact 10 MBB WiFi portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-aria-8",
    name: "Olimpia Splendid Dolceclima Aria 8",
    category: "portable-air-conditioners",
    price: 291,
    includes: "plug-and-play",
    short:
      "An 8,000 BTU/h monobloc portable air conditioner with energy class A and R290 refrigerant.",
    full: "The Olimpia Splendid Dolceclima Aria 8 is a monobloc portable air conditioner with 8,000 BTU/h (2,100 W) of cooling power. It is rated energy class A, uses R290 refrigerant and is rated at 65 dB noise level.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "8,000 BTU/h (2,100 W)"],
      ["Energy class", "A"],
      ["Noise level", "65 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Aria 8 portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-10-hp-wifi",
    name: "Olimpia Splendid Dolceclima 10 HP WiFi",
    category: "portable-air-conditioners",
    price: 323,
    includes: "plug-and-play",
    short:
      "A 10,000 BTU/h portable air conditioner with a heat pump and built-in Wi-Fi, rated energy class A.",
    full: "The Dolceclima 10 HP WiFi cools in summer and heats in the cooler seasons thanks to its heat pump, with 10,000 BTU/h (2,600 W) of cooling and 2,000 W of heating. It is rated energy class A for both cooling and heating, uses R290 refrigerant and is rated at 65 dB noise level. Built-in Wi-Fi lets you manage it from a smartphone.",
    specs: [
      ["Type", "Monobloc mobile air conditioner with heat pump"],
      ["Cooling capacity", "10,000 BTU/h (2,600 W)"],
      ["Heating capacity", "2,000 W"],
      ["Energy class", "A (cooling) / A (heating)"],
      ["Noise level", "65 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima 10 HP WiFi portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-compact-9-p",
    name: "Olimpia Splendid Dolceclima Compact 9 P",
    category: "portable-air-conditioners",
    price: 308,
    includes: "plug-and-play",
    short:
      "A 9,000 BTU/h monobloc portable air conditioner, 35 cm wide, with energy class A and R290 refrigerant.",
    full: "The Dolceclima Compact 9 P is a monobloc portable air conditioner that cools and dehumidifies, with 9,000 BTU/h (2.34 kW) of cooling power in a body 35 cm wide. It is rated energy class A, uses R290 refrigerant and is rated at 62 dB noise level.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "9,000 BTU/h (2.34 kW)"],
      ["Energy class", "A"],
      ["Noise level", "62 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Compact 9 P portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-air-pro-13-a-plus-wifi",
    name: "Olimpia Splendid Dolceclima Air Pro 13 A+ WiFi",
    category: "portable-air-conditioners",
    price: 448,
    includes: "plug-and-play",
    short:
      "A 13,000 BTU/h portable air conditioner with energy class A+, Wi-Fi and R290 refrigerant, for rooms up to 38 m².",
    full: "The Dolceclima Air Pro 13 A+ WiFi delivers 13,000 BTU/h (2.9 kW) of cooling for rooms up to 38 m² (83 m³). It is rated energy class A+, uses R290 refrigerant and is rated at 62 dB noise level. Built-in Wi-Fi lets you control it from a smartphone, and it also dehumidifies, runs a fan mode and has a timer and thermostat.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "13,000 BTU/h (2.9 kW)"],
      ["Energy class", "A+"],
      ["Room size", "Up to 38 m² (83 m³)"],
      ["Noise level", "62 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Air Pro 13 A+ WiFi portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-air-pro-13-a-plus",
    name: "Olimpia Splendid Dolceclima Air Pro 13 A+",
    category: "portable-air-conditioners",
    price: 451,
    includes: "plug-and-play",
    short:
      "A 13,000 BTU/h portable air conditioner with energy class A+ and R290 refrigerant.",
    full: "The Dolceclima Air Pro 13 A+ is a monobloc portable air conditioner with 13,000 BTU/h (2.93 kW) of cooling power. It is rated energy class A+, uses R290 refrigerant and is rated at 62 dB noise level. This is the same unit as the Air Pro 13 A+ WiFi without Wi-Fi connectivity.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "13,000 BTU/h (2.93 kW)"],
      ["Energy class", "A+"],
      ["Noise level", "62 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Air Pro 13 A+ portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-compact-a-plus",
    name: "Olimpia Splendid Dolceclima Compact A+",
    category: "portable-air-conditioners",
    price: 256,
    includes: "plug-and-play",
    short:
      "An 8,000 BTU/h portable air conditioner with energy class A+ and R290 refrigerant.",
    full: "The Dolceclima Compact A+ is a monobloc portable air conditioner with 8,000 BTU/h (2,100 W) of cooling power. It is rated energy class A+, uses R290 refrigerant and is rated at 63 dB noise level.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "8,000 BTU/h (2,100 W)"],
      ["Energy class", "A+"],
      ["Noise level", "63 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Compact A+ portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-air-pro-14-hp-wifi",
    name: "Olimpia Splendid Dolceclima Air Pro 14 HP WiFi",
    category: "portable-air-conditioners",
    price: 492,
    includes: "plug-and-play",
    short:
      "A 14,000 BTU/h portable air conditioner with a heat pump and Wi-Fi, for rooms up to 55 m².",
    full: "The Dolceclima Air Pro 14 HP WiFi is a monobloc portable air conditioner with 14,000 BTU/h (3,520 W) of cooling and 2,900 W of heating, for rooms up to 55 m². It is rated energy class A for cooling and A+ for heating, uses R290 refrigerant and is rated at 64 dB noise level. Built-in Wi-Fi lets you manage it from a smartphone, so it works in all seasons.",
    specs: [
      ["Type", "Monobloc mobile air conditioner with heat pump"],
      ["Cooling capacity", "14,000 BTU/h (3,520 W)"],
      ["Heating capacity", "2,900 W"],
      ["Energy class", "A (cooling) / A+ (heating)"],
      ["Room size", "Up to 55 m²"],
      ["Noise level", "64 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Air Pro 14 HP WiFi portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-silent-10-wifi",
    name: "Olimpia Splendid Dolceclima Silent 10 WiFi",
    category: "portable-air-conditioners",
    price: 391,
    includes: "plug-and-play",
    short:
      "A 10,000 BTU/h portable air conditioner with Wi-Fi, energy class A and R290 refrigerant, for rooms up to 80 m³.",
    full: "The Dolceclima Silent 10 WiFi is a monobloc portable air conditioner with 10,000 BTU/h (2.6 kW) of cooling for rooms up to 80 m³. It is rated energy class A, uses R290 refrigerant and is rated at 63 dB noise level. Built-in Wi-Fi lets you control it from a smartphone.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "10,000 BTU/h (2.6 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 80 m³"],
      ["Noise level", "63 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Silent 10 WiFi portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-silent-12-a-plus-wifi",
    name: "Olimpia Splendid Dolceclima Silent 12 A+ WiFi",
    category: "portable-air-conditioners",
    price: 454,
    includes: "plug-and-play",
    short:
      "A 12,000 BTU/h portable air conditioner with energy class A+ and Wi-Fi, for rooms up to 25 m².",
    full: "The Dolceclima Silent 12 A+ WiFi delivers 12,000 BTU/h (2.7 kW) of cooling for rooms up to 25 m². It is rated energy class A+, uses R290 refrigerant and is rated at 65 dB noise level. Built-in Wi-Fi lets you control it from a smartphone.",
    specs: [
      ["Type", "Monobloc mobile air conditioner"],
      ["Cooling capacity", "12,000 BTU/h (2.7 kW)"],
      ["Energy class", "A+"],
      ["Room size", "Up to 25 m²"],
      ["Noise level", "65 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Silent 12 A+ WiFi portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-silent-12-hp-p",
    name: "Olimpia Splendid Dolceclima Silent 12 HP P",
    category: "portable-air-conditioners",
    price: 468,
    includes: "plug-and-play",
    short:
      "A 12,000 BTU/h portable heat pump air conditioner with R290 refrigerant.",
    full: "The Dolceclima Silent 12 HP P is a portable air conditioner with a heat pump, so it cools in summer and heats in the cooler seasons. It delivers 12,000 BTU/h of cooling and uses R290 refrigerant. It comes with a multifunction remote control.",
    specs: [
      ["Type", "Portable heat pump air conditioner"],
      ["Cooling capacity", "12,000 BTU/h"],
      ["Refrigerant", "R290"],
    ],
    alt: "Olimpia Splendid Dolceclima Silent 12 HP P portable air conditioner",
  }),
  item({
    id: "olimpia-splendid-dolceclima-compact-9-mg",
    name: "Olimpia Splendid Dolceclima Compact 9 MG",
    category: "portable-air-conditioners",
    price: 253,
    includes: "plug-and-play",
    short:
      "A 9,000 BTU/h portable air conditioner in the Dolceclima Compact range.",
    full: "The Dolceclima Compact 9 MG is a portable air conditioner rated at 2,250 frigories per hour, about 2.6 kW (9,000 BTU/h) of cooling power. It is part of Olimpia Splendid's Dolceclima Compact range of monobloc portable units.",
    specs: [
      ["Type", "Portable air conditioner"],
      ["Cooling capacity", "9,000 BTU/h (2.6 kW)"],
    ],
    alt: "Olimpia Splendid Dolceclima Compact 9 MG portable air conditioner",
  }),
  item({
    id: "klarstein-breeze-box-smart-11000-btu",
    name: "Klarstein Breeze Box Smart 11000 BTU",
    category: "portable-air-conditioners",
    price: 350,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 11,000 BTU of cooling for rooms up to 51 m².",
    full: "The Klarstein Breeze Box Smart delivers 11,000 BTU (3.2 kW) of cooling for rooms up to 51 m², with energy class A. It is app-controlled and stands on caster wheels, so it can be moved from room to room.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "11,000 BTU (3.2 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 51 m²"],
    ],
    alt: "Klarstein Breeze Box Smart 11000 BTU portable air conditioner in anthracite with remote and app",
  }),
  item({
    id: "klarstein-breeze-box-smart-9000-btu",
    name: "Klarstein Breeze Box Smart 9000 BTU",
    category: "portable-air-conditioners",
    price: 350,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 9,000 BTU of cooling for rooms up to 33 m².",
    full: "The Klarstein Breeze Box Smart 9000 BTU cools rooms up to 33 m² with 2.6 kW of cooling power and energy class A. It is controlled via app or remote and rolls on casters for easy moving between rooms.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "9,000 BTU (2.6 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 33 m²"],
    ],
    alt: "Klarstein Breeze Box Smart 9000 BTU portable air conditioner in white with remote and app",
  }),
  item({
    id: "klarstein-breeze-box-smart-7000-btu",
    name: "Klarstein Breeze Box Smart 7000 BTU",
    category: "portable-air-conditioners",
    price: 394,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 7,000 BTU of cooling for rooms up to 25 m².",
    full: "The Klarstein Breeze Box Smart 7K is a 3-in-1 portable unit that cools, dehumidifies and ventilates, with 7,000 BTU (2.0 kW) for rooms up to 25 m². It has smart app control and a 24-hour timer.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "7,000 BTU (2.0 kW)"],
      ["Room size", "Up to 25 m²"],
    ],
    alt: "Klarstein Breeze Box Smart 7000 BTU portable air conditioner in white",
  }),
  item({
    id: "klarstein-airelux-smart-9000-btu",
    name: "Klarstein AireLux Smart 9000 BTU",
    category: "portable-air-conditioners",
    price: 349,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 9,000 BTU of cooling for rooms up to 33 m², using R290 refrigerant.",
    full: "The Klarstein AireLux Smart 9000 BTU cools rooms up to 33 m² with 2.6 kW of cooling power and energy class A. It uses the natural refrigerant R290 and is controlled via the Klarstein app.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "9,000 BTU (2.6 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 33 m²"],
      ["Refrigerant", "R290"],
    ],
    alt: "Klarstein AireLux Smart 9000 BTU portable air conditioner",
  }),
  item({
    id: "klarstein-aero-ring-9k",
    name: "Klarstein Aero Ring 9K",
    category: "portable-air-conditioners",
    price: 352,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 9,000 BTU of cooling for rooms up to 31 m².",
    full: "The Klarstein Aero Ring 9K cools rooms up to 31 m² with 9,000 BTU (2.6 kW) and energy class A. Its ring-shaped front grille sets it apart visually, and it is controlled via app or voice commands.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "9,000 BTU (2.6 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 31 m²"],
    ],
    alt: "Klarstein Aero Ring 9K portable air conditioner in white with circular front grille",
  }),
  item({
    id: "klarstein-aero-ring-7k",
    name: "Klarstein Aero Ring 7K",
    category: "portable-air-conditioners",
    price: 287,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 7,000 BTU of cooling for rooms up to 25 m².",
    full: "The Klarstein Aero Ring 7K is the smaller model in the Aero Ring line, with 7,000 BTU of cooling for rooms up to 25 m² and energy class A. It is app-controlled and has the same ring-grille front design as the 9K.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "7,000 BTU"],
      ["Energy class", "A"],
      ["Room size", "Up to 25 m²"],
    ],
    alt: "Klarstein Aero Ring 7K portable air conditioner in black with circular front grille",
  }),
  item({
    id: "klarstein-pure-blizzard-smart-7k",
    name: "Klarstein Pure Blizzard Smart 7k",
    category: "portable-air-conditioners",
    price: 360,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 7,000 BTU of cooling for rooms of 21–34 m².",
    full: "The Klarstein Pure Blizzard Smart 7k cools with 7,000 BTU (2.1 kW) and energy class A, suited to rooms of 21–34 m². It comes with a remote control and app control.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "7,000 BTU (2.1 kW)"],
      ["Energy class", "A"],
      ["Room size", "21–34 m²"],
    ],
    alt: "Klarstein Pure Blizzard Smart 7k portable air conditioner in white",
  }),
  item({
    id: "klarstein-pure-blizzard-smart-9k",
    name: "Klarstein Pure Blizzard Smart 9k",
    category: "portable-air-conditioners",
    price: 416,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 9,000 BTU of cooling for rooms of 26–44 m², using R290 refrigerant.",
    full: "The Klarstein Pure Blizzard Smart 9k delivers 9,000 BTU (2.6 kW) of cooling for rooms of 26–44 m², with energy class A and R290 refrigerant. It is controlled by remote or app and stands on caster wheels.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "9,000 BTU (2.6 kW)"],
      ["Energy class", "A"],
      ["Room size", "26–44 m²"],
      ["Refrigerant", "R290"],
    ],
    alt: "Klarstein Pure Blizzard Smart 9k portable air conditioner in black",
  }),
  item({
    id: "klarstein-kraftwerk-smart-10k",
    name: "Klarstein Kraftwerk Smart 10K",
    category: "portable-air-conditioners",
    price: 440,
    includes: "plug-and-play",
    short:
      "Smart portable air conditioner with 10,000 BTU of cooling for rooms of 29–49 m².",
    full: "The Klarstein Kraftwerk Smart 10K is a 3-in-1 portable unit that cools, dehumidifies and ventilates, with 10,000 BTU (2.9 kW) for rooms of 29–49 m². It has energy class A and is controlled via app or remote.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "10,000 BTU (2.9 kW)"],
      ["Energy class", "A"],
      ["Room size", "29–49 m²"],
    ],
    alt: "Klarstein Kraftwerk Smart 10K portable air conditioner in anthracite",
  }),
  item({
    id: "klarstein-metrobreeze-rome-10000-btu",
    name: "Klarstein Metrobreeze Rome 10000 BTU",
    category: "portable-air-conditioners",
    price: 490,
    includes: "plug-and-play",
    short:
      "Portable air conditioner with 10,000 BTU of cooling and energy class A+.",
    full: "The Klarstein Metrobreeze Rome 10000 BTU cools with 2.9 kW and carries energy class A+. It is a portable monobloc unit on caster wheels.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "10,000 BTU (2.9 kW)"],
      ["Energy class", "A+"],
    ],
    alt: "Klarstein Metrobreeze Rome 10000 BTU portable air conditioner in white",
  }),
  item({
    id: "suntec-impuls-2-0-eco-r290",
    name: "Suntec Impuls 2.0 Eco R290",
    category: "portable-air-conditioners",
    price: 327,
    includes: "plug-and-play",
    short:
      "3-in-1 portable air conditioner with 7,000 BTU of cooling for rooms up to 25 m², using R290 refrigerant.",
    full: "The Suntec Impuls 2.0 Eco R290 cools, dehumidifies and ventilates, with 7,000 BTU (2 kW) for rooms up to 25 m² and energy class A. It uses R290 refrigerant and runs at 63 dB(A).",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "7,000 BTU (2 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 25 m²"],
      ["Noise level", "63 dB(A)"],
      ["Refrigerant", "R290"],
    ],
    alt: "Suntec Impuls 2.0 Eco R290 portable air conditioner in white",
  }),
  item({
    id: "suntec-impuls-2-6-eco-r290",
    name: "Suntec Impuls 2.6 Eco R290",
    category: "portable-air-conditioners",
    price: 348,
    includes: "plug-and-play",
    short:
      "3-in-1 portable air conditioner with 9,000 BTU of cooling for rooms up to 34 m², using R290 refrigerant.",
    full: "The Suntec Impuls 2.6 Eco R290 cools, dehumidifies and ventilates, with 9,000 BTU (2.6 kW) for rooms up to 34 m² and energy class A. It uses R290 refrigerant and has a maximum sound level of 65 dB(A).",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "9,000 BTU (2.6 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 34 m²"],
      ["Noise level", "65 dB(A)"],
      ["Refrigerant", "R290"],
    ],
    alt: "Suntec Impuls 2.6 Eco R290 portable air conditioner in white",
  }),
  item({
    id: "suntec-impuls-3-5-eco-r290-app",
    name: "Suntec Impuls 3.5 Eco R290 APP",
    category: "portable-air-conditioners",
    price: 460,
    includes: "plug-and-play",
    short:
      "App-controlled portable air conditioner with 12,000 BTU of cooling for rooms up to 60 m², using R290 refrigerant.",
    full: "The Suntec Impuls 3.5 Eco R290 APP is the largest in the Impuls line, with 12,000 BTU (3.5 kW) for rooms up to 60 m² and energy class A. It is controlled via the Suntec app, uses R290 refrigerant and has a maximum sound level of 65 dB(A).",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "12,000 BTU (3.5 kW)"],
      ["Energy class", "A"],
      ["Room size", "Up to 60 m²"],
      ["Noise level", "65 dB(A)"],
      ["Refrigerant", "R290"],
    ],
    alt: "Suntec Impuls 3.5 Eco R290 APP portable air conditioner in white with smartphone app",
  }),
  item({
    id: "suntec-advance-9-0-eco-r290",
    name: "Suntec Advance 9.0 Eco R290",
    category: "portable-air-conditioners",
    price: 419,
    includes: "plug-and-play",
    short:
      "Portable air conditioner with 8,189 BTU/h of cooling for rooms up to 34 m², using R290 refrigerant.",
    full: "The Suntec Advance 9.0 Eco R290 cools with 2,400 W (8,189 BTU/h) for rooms up to 34 m², with energy class A. It uses R290 refrigerant and has a maximum sound level of 65 dB.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "8,189 BTU/h (2,400 W)"],
      ["Energy class", "A"],
      ["Room size", "Up to 34 m²"],
      ["Noise level", "65 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Suntec Advance 9.0 Eco R290 portable air conditioner in white",
  }),
  item({
    id: "suntec-coolmaster-2-0-eco-r290-app",
    name: "Suntec Coolmaster 2.0 Eco R290 APP",
    category: "portable-air-conditioners",
    price: 446,
    includes: "plug-and-play",
    short:
      "App-controlled portable air conditioner with 7,000 BTU of cooling for rooms up to 25 m², using R290 refrigerant.",
    full: "The Suntec Coolmaster 2.0 Eco R290 APP cools with 7,000 BTU (2,100 W) for rooms up to 25 m², with energy class A. It is controlled via the Suntec app, uses R290 refrigerant and has a maximum sound level of 64 dB.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "7,000 BTU (2,100 W)"],
      ["Energy class", "A"],
      ["Room size", "Up to 25 m²"],
      ["Noise level", "64 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Suntec Coolmaster 2.0 Eco R290 APP portable air conditioner in white",
  }),
  item({
    id: "suntec-impuls-2-0-plus-eco-r290",
    name: "Suntec Impuls 2.0+ Eco R290",
    category: "portable-air-conditioners",
    price: 323,
    includes: "plug-and-play",
    short:
      "3-in-1 portable air conditioner with 7,165 BTU/h of cooling for rooms up to 28 m², using R290 refrigerant.",
    full: "The Suntec Impuls 2.0+ Eco R290 cools, dehumidifies and ventilates, with 2,100 W (7,165 BTU/h) for rooms up to 28 m² and energy class A. It uses R290 refrigerant, has a timer and sleep mode, and a maximum sound pressure of 64 dB.",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "7,165 BTU/h (2,100 W)"],
      ["Energy class", "A"],
      ["Room size", "Up to 28 m²"],
      ["Noise level", "64 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Suntec Impuls 2.0+ Eco R290 portable air conditioner in white",
  }),
  item({
    id: "hisense-aph12-12000-btu",
    name: "Hisense APH12 12000 BTU",
    category: "portable-air-conditioners",
    price: 399,
    includes: "plug-and-play",
    short:
      "Reversible portable air conditioner with 12,000 BTU of cooling and 3,000 W of heating for rooms up to 35 m².",
    full: "The Hisense APH12 is a reversible monobloc that cools with 12,000 BTU (3,500 W) and heats with 3,000 W, for rooms up to 35 m². It carries energy class A, uses R290 refrigerant and runs between 54 and 64 dB.",
    specs: [
      ["Type", "Portable monobloc air conditioner (cooling and heating)"],
      ["Cooling capacity", "12,000 BTU (3,500 W)"],
      ["Energy class", "A"],
      ["Room size", "Up to 35 m²"],
      ["Noise level", "54–64 dB"],
      ["Refrigerant", "R290"],
    ],
    alt: "Hisense APH12 12000 BTU portable air conditioner in white",
  }),
  item({
    id: "gree-mona-12000-btu",
    name: "Gree Mona Portable 12000 BTU (GPH12AN-K5NNA1A)",
    category: "portable-air-conditioners",
    price: 499,
    includes: "plug-and-play",
    short:
      "Reversible portable air conditioner with 12,000 BTU of cooling and heating, with Wi-Fi control.",
    full: "The Gree Mona GPH12AN-K5NNA1A cools and heats with 3,500 W each way, rated 12,000 BTU, with energy class A for cooling and A++ for heating. It uses R290 refrigerant and has Wi-Fi control.",
    specs: [
      ["Type", "Portable monobloc air conditioner (cooling and heating)"],
      ["Cooling capacity", "12,000 BTU (3,500 W)"],
      ["Energy class", "A (cooling) / A++ (heating)"],
      ["Refrigerant", "R290"],
    ],
    alt: "Gree Mona GPH12AN-K5NNA1A portable air conditioner in white",
  }),
  item({
    id: "aeg-chillflex-pro-axp26u338cw",
    name: "AEG ChillFlex Pro AXP26U338CW",
    category: "portable-air-conditioners",
    price: 362,
    includes: "plug-and-play",
    short:
      "Portable air conditioner with 8,871 BTU/h of cooling for rooms up to 40 m², using R290 refrigerant.",
    full: "The AEG ChillFlex Pro AXP26U338CW cools with 2,600 W (8,871 BTU/h) for rooms up to 40 m², with energy class A. It uses R290 refrigerant and has a maximum sound level of 64 dB(A).",
    specs: [
      ["Type", "Portable monobloc air conditioner"],
      ["Cooling capacity", "8,871 BTU/h (2,600 W)"],
      ["Energy class", "A"],
      ["Room size", "Up to 40 m²"],
      ["Noise level", "64 dB(A)"],
      ["Refrigerant", "R290"],
    ],
    alt: "AEG ChillFlex Pro AXP26U338CW portable air conditioner in white",
  }),
];
