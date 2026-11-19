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
];
