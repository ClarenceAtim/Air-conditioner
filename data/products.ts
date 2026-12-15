/**
 * Product catalogue + category metadata for Eurocooling.
 *
 * All prices are in EUR (€). Product images are stored locally in
 * /public/products/<id>.jpg so they always load and always match the product.
 * Replace any image with your own photography by dropping a file of the same
 * name into /public/products/.
 */

import { acProducts } from "./products-ac";
import { budgetProducts } from "./products-budget";
import { wave2Products } from "./products-wave2";
import { wave3Products } from "./products-wave3";
import { wave4Products } from "./products-wave4";

export type CategorySlug =
  | "portable-air-conditioners"
  | "split-systems"
  | "heat-pumps"
  | "multi-split-systems"
  | "window-ac-units"
  | "tower-pedestal-fans"
  | "evaporative-coolers"
  | "smart-thermostats"
  | "dehumidifiers"
  | "electric-heaters";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
}

export interface Spec {
  label: string;
  value: string;
}

/** A single FAQ entry — rendered on the product page and as FAQPage markup. */
export interface ProductFaq {
  question: string;
  answer: string;
}

/** An internal link to a guide, page or related product. */
export interface ProductLink {
  label: string;
  href: string;
}

/** A written customer review — shown on the product page only after verification. */
export interface ProductReview {
  name: string;
  rating: number; // 1–5
  text: string;
  /** ISO date the review was left. */
  date: string;
}

export interface Product {
  id: string; // URL slug, also used as the dynamic route param
  name: string;
  category: CategorySlug;
  price: number; // EUR
  shortDescription: string;
  fullDescription: string;
  specs: Spec[];
  inStock: boolean;
  /** ISO date — used for the "Newest" sort on the shop page. */
  createdAt: string;
  rating: number; // 0–5
  reviews: number;
  featured: boolean;
  image: string;
  imageAlt: string;
  /** Optional per-product FAQs, shown on the product page. */
  faqs?: ProductFaq[];
  /** Written verified reviews, shown on the product page. */
  reviewList?: ProductReview[];
  /** Optional links to guides, pages or related products. */
  relatedLinks?: ProductLink[];
}

/** Local product image path. Files live in /public/products/. */
const img = (id: string) => `/products/${id}.jpg`;

export const categories: Category[] = [
  {
    slug: "portable-air-conditioners",
    name: "Portable Air Conditioners",
    shortName: "Portable ACs",
    description:
      "Wheel-around cooling power for any room — no installation, just plug in and chill.",
    image: img("arctic-breeze-9000-portable-ac"),
  },
  {
    slug: "split-systems",
    name: "Split & Wall-Mounted Systems",
    shortName: "Split Systems",
    description:
      "Whisper-quiet, high-efficiency cooling and heating for whole rooms, all year round.",
    image: img("evercool-inverter-split-3-5kw"),
  },
  {
    slug: "heat-pumps",
    name: "Heat Pumps for Winter Heating",
    shortName: "Heat Pumps",
    description:
      "Air-to-air inverter heat pumps with high SCOP ratings. Efficient winter heating and summer cooling from Hisense, Midea, Toshiba, Panasonic, Fujitsu and more.",
    image: img("hisense-energy-pro-x-2-5kw"),
  },
  {
    slug: "multi-split-systems",
    name: "Multi-Split Systems",
    shortName: "Multi-Split",
    description:
      "One outdoor unit for two to five rooms, each room controlled on its own. Daikin and Gree multi-split systems.",
    image: img("daikin-multi-split-2-rooms"),
  },
  {
    slug: "window-ac-units",
    name: "Window AC Units",
    shortName: "Window ACs",
    description:
      "Compact, powerful and budget-friendly cooling that fits neatly in your window frame.",
    image: img("breezeline-window-8000"),
  },
  {
    slug: "tower-pedestal-fans",
    name: "Tower & Pedestal Fans",
    shortName: "Fans",
    description:
      "Sleek, oscillating airflow with smart controls — cool a room for pennies a day.",
    image: img("zephyr-tower-fan-pro"),
  },
  {
    slug: "evaporative-coolers",
    name: "Evaporative Air Coolers",
    shortName: "Air Coolers",
    description:
      "Eco-friendly evaporative cooling that uses up to 90% less energy than traditional AC.",
    image: img("oasis-evaporative-cooler-10l"),
  },
  {
    slug: "smart-thermostats",
    name: "Smart Thermostats",
    shortName: "Thermostats",
    description:
      "Take control of your climate from anywhere and cut your energy bills automatically.",
    image: img("climatesense-smart-thermostat"),
  },
  {
    slug: "dehumidifiers",
    name: "Dehumidifiers",
    shortName: "Dehumidifiers",
    description:
      "Keep rooms dry and comfortable — compressor and desiccant dehumidifiers from 8 to 30 litres a day.",
    image: img("meaco-arete-one-12l"),
  },
  {
    slug: "electric-heaters",
    name: "Electric Heaters",
    shortName: "Heaters",
    description:
      "Compact portable electric fan heaters for instant warmth at your desk, bedside or in small rooms — no installation, just plug in.",
    image: img("portable-mini-electric-fan-heater"),
  },
];

const baseProducts: Product[] = [
  // ─────────────── Electric Heaters ───────────────
  {
    id: "portable-mini-electric-fan-heater",
    name: "Portable Mini Electric Fan Heater",
    category: "electric-heaters",
    price: 49,
    shortDescription:
      "Compact portable electric fan heater with carry handle for instant warmth at your desk, bedside or in small rooms.",
    fullDescription:
      "A compact portable electric fan heater for quick, targeted warmth where you need it — at your desk, beside the bed, or in a small room that never quite heats up. The built-in carry handle makes it easy to move from room to room, and the front grille directs warm air straight towards you. No installation: just place it on a flat, stable surface, plug in and switch on. Exact power rating and plug type are confirmed by email with your order confirmation before you pay, so you can check it suits your socket and room before committing.",
    specs: [
      { label: "Type", value: "Portable electric fan heater" },
      { label: "Carry handle", value: "Yes — built-in top handle" },
      { label: "Colour", value: "White with brown handle" },
      { label: "Power rating", value: "Confirmed by email before payment" },
      { label: "Plug", value: "Confirmed by email before payment" },
      { label: "Use", value: "Indoor, small rooms / desk / bedside" },
    ],
    inStock: true,
    createdAt: "2026-12-15",
    rating: 0,
    reviews: 0,
    featured: false,
    image: img("portable-mini-electric-fan-heater"),
    imageAlt:
      "White portable mini electric fan heater with brown carry handle blowing warm air",
  },
  // ─────────────── Portable Air Conditioners ───────────────
  {
    id: "arctic-breeze-9000-portable-ac",
    name: "Arctic Breeze 9000 Portable AC",
    category: "portable-air-conditioners",
    price: 299,
    shortDescription:
      "9,000 BTU portable air conditioner with cooling, fan and dehumidifier modes for rooms up to 25 m².",
    fullDescription:
      "The Arctic Breeze 9000 is the easy-living answer to a European heatwave. With 9,000 BTU of cooling power it tames rooms up to 25 m² in minutes, while the built-in dehumidifier strips out sticky humidity for all-day comfort. Four caster wheels and a top-mounted handle mean you can roll it from bedroom to living room in seconds — no tools, no installation, no fuss. The included window-venting kit fits sash and casement windows common across the UK and Europe, and the 24-hour timer plus sleep mode keep nights cool and quiet at just 54 dB.",
    specs: [
      { label: "Cooling capacity", value: "9,000 BTU (2.6 kW)" },
      { label: "Room size", value: "Up to 25 m²" },
      { label: "Modes", value: "Cool / Fan / Dehumidify" },
      { label: "Noise level", value: "54 dB" },
      { label: "Energy class", value: "A" },
      { label: "Dimensions", value: "70 × 35 × 35 cm" },
      { label: "Weight", value: "24 kg" },
      { label: "Plug", value: "EU / UK adapter included" },
    ],
    inStock: true,
    createdAt: "2025-03-12",
    rating: 4.6,
    reviews: 218,
    featured: true,
    image: img("arctic-breeze-9000-portable-ac"),
    imageAlt:
      "White Arctic Breeze 9000 portable air conditioner on castor wheels",
  },
  {
    id: "polar-pro-12000-portable-ac",
    name: "Polar Pro 12000 Portable AC",
    category: "portable-air-conditioners",
    price: 449,
    shortDescription:
      "Powerful 12,000 BTU portable AC with Wi-Fi app control and self-evaporating technology.",
    fullDescription:
      "Designed for larger living spaces, the Polar Pro 12000 delivers a serious 12,000 BTU of cooling for rooms up to 35 m². Smart Wi-Fi connectivity lets you start cooling from your phone before you get home, and voice control works with Alexa and Google Home. The clever self-evaporating system recycles condensate, so there's no bucket to empty even on the most humid days. A washable anti-bacterial filter keeps the air fresh, while the eco-inverter compressor trims energy use without sacrificing power.",
    specs: [
      { label: "Cooling capacity", value: "12,000 BTU (3.5 kW)" },
      { label: "Room size", value: "Up to 35 m²" },
      { label: "Smart control", value: "Wi-Fi app + Alexa / Google" },
      { label: "Noise level", value: "52 dB" },
      { label: "Energy class", value: "A+" },
      { label: "Dimensions", value: "76 × 39 × 39 cm" },
      { label: "Weight", value: "29 kg" },
      { label: "Plug", value: "EU / UK adapter included" },
    ],
    inStock: true,
    createdAt: "2025-05-02",
    rating: 4.8,
    reviews: 341,
    featured: true,
    image: img("polar-pro-12000-portable-ac"),
    imageAlt:
      "Polar Pro 12000 portable air conditioner with blue digital display",
  },
  {
    id: "frostmate-mini-7000-portable-ac",
    name: "FrostMate Mini 7000 Portable AC",
    category: "portable-air-conditioners",
    price: 189,
    shortDescription:
      "Compact 7,000 BTU portable air conditioner — perfect for bedrooms, studies and small offices.",
    fullDescription:
      "Small footprint, big chill. The FrostMate Mini 7000 packs 7,000 BTU of cooling into a slimline cabinet that tucks neatly into the corner of any bedroom, study or home office up to 18 m². Despite its size it still offers three modes, a 12-hour timer and a remote control, and at just 18 kg it's the lightest portable unit in our range. The night mode dims the display and drops the fan to a barely-there whisper so you can sleep undisturbed.",
    specs: [
      { label: "Cooling capacity", value: "7,000 BTU (2.0 kW)" },
      { label: "Room size", value: "Up to 18 m²" },
      { label: "Modes", value: "Cool / Fan / Dehumidify" },
      { label: "Noise level", value: "50 dB" },
      { label: "Energy class", value: "A" },
      { label: "Dimensions", value: "65 × 31 × 31 cm" },
      { label: "Weight", value: "18 kg" },
      { label: "Plug", value: "EU / UK adapter included" },
    ],
    inStock: true,
    createdAt: "2025-01-20",
    rating: 4.4,
    reviews: 156,
    featured: false,
    image: img("frostmate-mini-7000-portable-ac"),
    imageAlt: "Compact white FrostMate Mini portable air conditioner",
  },
  {
    id: "glacier-max-14000-portable-ac",
    name: "Glacier Max 14000 Portable AC",
    category: "portable-air-conditioners",
    price: 629,
    shortDescription:
      "Flagship 14,000 BTU dual-hose portable AC with heat-pump heating for year-round comfort.",
    fullDescription:
      "Our flagship portable, the Glacier Max 14000, uses an efficient dual-hose design to cool large open-plan spaces up to 45 m² faster and more efficiently than single-hose rivals. Beyond summer cooling it doubles as a heat pump, gently warming rooms in the shoulder seasons, so you get value all year round. A full-colour touch display, Wi-Fi app, and human-presence sensor that directs airflow where it's needed round out a genuinely premium package.",
    specs: [
      { label: "Cooling capacity", value: "14,000 BTU (4.1 kW)" },
      { label: "Heating", value: "Heat pump, up to 3.8 kW" },
      { label: "Room size", value: "Up to 45 m²" },
      { label: "Design", value: "Dual-hose" },
      { label: "Smart control", value: "Wi-Fi app + voice" },
      { label: "Noise level", value: "55 dB" },
      { label: "Energy class", value: "A++" },
      { label: "Weight", value: "34 kg" },
    ],
    inStock: false,
    createdAt: "2025-06-01",
    rating: 4.9,
    reviews: 97,
    featured: true,
    image: img("glacier-max-14000-portable-ac"),
    imageAlt:
      "Premium dark grey Glacier Max dual-hose portable air conditioner",
  },
  {
    id: "tundraflow-10000-portable-ac",
    name: "TundraFlow 10000 Portable AC",
    category: "portable-air-conditioners",
    price: 379,
    shortDescription:
      "Sleek 10,000 BTU portable AC with eco mode and a 24-hour timer for medium rooms up to 30 m².",
    fullDescription:
      "The TundraFlow 10000 hits the sweet spot between the compact FrostMate and the powerful Polar Pro. Its 10,000 BTU output cools medium rooms up to 30 m² quickly and quietly, and the brushed-silver finish looks at home in any modern interior. An eco mode keeps energy use in check, while the easy-glide casters and lift-out washable filter make day-to-day living effortless. Cooling, fan and dehumidifying modes are all a button-press away on the included remote.",
    specs: [
      { label: "Cooling capacity", value: "10,000 BTU (2.9 kW)" },
      { label: "Room size", value: "Up to 30 m²" },
      { label: "Modes", value: "Cool / Fan / Dehumidify / Eco" },
      { label: "Noise level", value: "53 dB" },
      { label: "Energy class", value: "A+" },
      { label: "Dimensions", value: "72 × 36 × 36 cm" },
      { label: "Weight", value: "26 kg" },
      { label: "Plug", value: "EU / UK adapter included" },
    ],
    inStock: true,
    createdAt: "2025-06-18",
    rating: 4.5,
    reviews: 64,
    featured: false,
    image: img("tundraflow-10000-portable-ac"),
    imageAlt: "Sleek silver-grey TundraFlow 10000 portable air conditioner on wheels",
  },

  // ─────────────── Split / Wall-Mounted Systems ───────────────
  {
    id: "evercool-inverter-split-3-5kw",
    name: "EverCool Inverter Split System 3.5 kW",
    category: "split-systems",
    price: 1149,
    shortDescription:
      "Wall-mounted inverter split system with A+++ efficiency, heating and cooling for a single room.",
    fullDescription:
      "The EverCool 3.5 kW inverter split system is the gold standard for fixed-room comfort. Its DC inverter compressor continuously modulates output to hold your exact target temperature, sipping energy and running whisper-quiet at just 19 dB on low. Cooling in summer and efficient heat-pump heating in winter make it a true year-round investment. Supplied as a matched indoor and outdoor unit; professional installation recommended (we can recommend certified installers across the EU).",
    specs: [
      { label: "Cooling capacity", value: "3.5 kW (12,000 BTU)" },
      { label: "Heating capacity", value: "3.8 kW" },
      { label: "Room size", value: "Up to 35 m²" },
      { label: "Compressor", value: "DC inverter" },
      { label: "Noise level", value: "From 19 dB" },
      { label: "Energy class", value: "A+++ / A++" },
      { label: "Refrigerant", value: "R32 (low-GWP)" },
      { label: "Warranty", value: "5 years on compressor" },
    ],
    inStock: true,
    createdAt: "2025-02-14",
    rating: 4.7,
    reviews: 184,
    featured: true,
    image: img("evercool-inverter-split-3-5kw"),
    imageAlt: "White EverCool wall-mounted split air conditioner indoor unit",
    faqs: [
      {
        question: "Does it need professional installation?",
        answer: "Professional installation is recommended. The EverCool is supplied as a matched indoor and outdoor unit, and we can recommend certified installers across the EU.",
      },
      {
        question: "Does it heat as well as cool?",
        answer: "Yes — it cools at 3.5 kW and heats at 3.8 kW, so it works all year round. It runs at just 19 dB on low.",
      },
      {
        question: "What warranty does it come with?",
        answer: "5 years on the compressor.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "Air Conditioning Installation and Maintenance: European Guide",
        href: "/blog/air-conditioning-installation-maintenance-europe",
      },
    ],
  },
  {
    id: "evercool-inverter-split-5kw",
    name: "EverCool Inverter Split System 5.0 kW",
    category: "split-systems",
    price: 1499,
    shortDescription:
      "Higher-capacity 5 kW inverter split system for large living rooms and open-plan spaces.",
    fullDescription:
      "Step up to 5 kW of inverter-driven cooling and heating for larger rooms and open-plan layouts up to 50 m². The EverCool 5.0 kW pairs a robust outdoor condenser with a stylish slimline indoor unit featuring 4-way airflow, a self-cleaning evaporator and a built-in ioniser for fresher air. Wi-Fi comes as standard, with scheduling, geofencing and energy-monitoring all handled from the EverCool app.",
    specs: [
      { label: "Cooling capacity", value: "5.0 kW (18,000 BTU)" },
      { label: "Heating capacity", value: "5.4 kW" },
      { label: "Room size", value: "Up to 50 m²" },
      { label: "Compressor", value: "DC inverter" },
      { label: "Noise level", value: "From 22 dB" },
      { label: "Energy class", value: "A++ / A+" },
      { label: "Smart control", value: "Wi-Fi app + voice" },
      { label: "Warranty", value: "5 years on compressor" },
    ],
    inStock: true,
    createdAt: "2025-04-08",
    rating: 4.6,
    reviews: 132,
    featured: false,
    image: img("evercool-inverter-split-5kw"),
    imageAlt: "White slimline EverCool 5kW split air conditioner indoor unit",
    faqs: [
      {
        question: "What size room does it suit?",
        answer: "Large living rooms and open-plan spaces up to 50 m². It cools at 5.0 kW and heats at 5.4 kW.",
      },
      {
        question: "Can I control it from my phone?",
        answer: "Yes — wifi comes as standard, with scheduling, geofencing and energy monitoring in the EverCool app, plus voice control.",
      },
      {
        question: "What warranty does it come with?",
        answer: "5 years on the compressor.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "Air Conditioning Installation and Maintenance: European Guide",
        href: "/blog/air-conditioning-installation-maintenance-europe",
      },
    ],
  },
  {
    id: "evercool-multi-split-dual-zone",
    name: "EverCool Multi-Split Dual-Zone System",
    category: "split-systems",
    price: 1899,
    shortDescription:
      "One outdoor unit, two indoor heads — independently control the climate in two rooms.",
    fullDescription:
      "Cool two rooms from a single discreet outdoor condenser with the EverCool Multi-Split Dual-Zone system. Each indoor head runs independently, so you can chill the bedroom while the living room warms up — ideal for homes where running two separate systems isn't practical. Inverter efficiency, R32 refrigerant and full app control come as standard, and the kit ships with both indoor units, the outdoor condenser and mounting hardware.",
    specs: [
      { label: "Configuration", value: "1 outdoor + 2 indoor heads" },
      { label: "Total capacity", value: "2 × 2.5 kW" },
      { label: "Room size", value: "2 rooms up to 25 m² each" },
      { label: "Compressor", value: "DC inverter" },
      { label: "Noise level", value: "From 20 dB (indoor)" },
      { label: "Energy class", value: "A++" },
      { label: "Refrigerant", value: "R32 (low-GWP)" },
      { label: "Warranty", value: "5 years on compressor" },
    ],
    inStock: true,
    createdAt: "2025-05-19",
    rating: 4.8,
    reviews: 76,
    featured: false,
    image: img("evercool-multi-split-dual-zone"),
    imageAlt: "White EverCool ductless mini-split air conditioner indoor unit",
    faqs: [
      {
        question: "How does the dual-zone system work?",
        answer: "One outdoor condenser serves two indoor heads, each running independently — so you can cool the bedroom while the living room warms up. Each room can be up to 25 m².",
      },
      {
        question: "What is included?",
        answer: "The kit ships with both indoor units, the outdoor condenser and mounting hardware. Inverter efficiency, R32 refrigerant and full app control come as standard.",
      },
      {
        question: "What warranty does it come with?",
        answer: "5 years on the compressor.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "Air Conditioning Installation and Maintenance: European Guide",
        href: "/blog/air-conditioning-installation-maintenance-europe",
      },
    ],
  },
  {
    id: "evercool-slim-split-2-6kw",
    name: "EverCool Slim Inverter Split 2.6 kW",
    category: "split-systems",
    price: 949,
    shortDescription:
      "Compact 2.6 kW inverter split system — efficient, quiet cooling and heating for smaller rooms.",
    fullDescription:
      "Perfect for bedrooms, studies and box rooms, the EverCool Slim 2.6 kW brings inverter efficiency to smaller spaces up to 25 m². The ultra-slim indoor unit sits discreetly on the wall and runs at a barely-there 18 dB on its sleep setting, while the heat-pump function keeps the room cosy in winter. R32 refrigerant and an A++ rating keep both the planet and your bills happy. Supplied as a matched indoor/outdoor pair; professional installation recommended.",
    specs: [
      { label: "Cooling capacity", value: "2.6 kW (9,000 BTU)" },
      { label: "Heating capacity", value: "2.9 kW" },
      { label: "Room size", value: "Up to 25 m²" },
      { label: "Compressor", value: "DC inverter" },
      { label: "Noise level", value: "From 18 dB" },
      { label: "Energy class", value: "A++ / A+" },
      { label: "Refrigerant", value: "R32 (low-GWP)" },
      { label: "Warranty", value: "5 years on compressor" },
    ],
    inStock: true,
    createdAt: "2025-06-22",
    rating: 4.5,
    reviews: 41,
    featured: false,
    image: img("evercool-slim-split-2-6kw"),
    imageAlt: "Compact white EverCool slim split air conditioner indoor unit",
    faqs: [
      {
        question: "Does it need professional installation?",
        answer: "Professional installation is recommended. It is supplied as a matched indoor/outdoor pair.",
      },
      {
        question: "What size room does it suit?",
        answer: "Smaller rooms up to 25 m² — bedrooms, studies and box rooms. It cools at 2.6 kW and heats at 2.9 kW.",
      },
      {
        question: "How quiet is it?",
        answer: "It runs at a barely-there 18 dB on its sleep setting.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "Air Conditioning Installation and Maintenance: European Guide",
        href: "/blog/air-conditioning-installation-maintenance-europe",
      },
    ],
  },

  // ─────────────── Window AC Units ───────────────
  {
    id: "breezeline-window-8000",
    name: "BreezeLine Window AC 8000",
    category: "window-ac-units",
    price: 249,
    shortDescription:
      "8,000 BTU window air conditioner with easy-fit kit and remote control for rooms up to 22 m².",
    fullDescription:
      "The BreezeLine Window AC 8000 slots into a standard sash window and gets to work fast, pushing 8,000 BTU of cooling into rooms up to 22 m². The supplied expandable side panels and weather seal make for a tidy, draught-free fit, and the mesh filter pulls out for a quick rinse under the tap. Digital controls, a 24-hour timer and a full-function remote make day-to-day use effortless.",
    specs: [
      { label: "Cooling capacity", value: "8,000 BTU (2.3 kW)" },
      { label: "Room size", value: "Up to 22 m²" },
      { label: "Window type", value: "Sash / vertical, 50–95 cm" },
      { label: "Noise level", value: "53 dB" },
      { label: "Energy class", value: "A" },
      { label: "Dimensions", value: "45 × 38 × 33 cm" },
      { label: "Weight", value: "23 kg" },
      { label: "Plug", value: "EU / UK adapter included" },
    ],
    inStock: true,
    createdAt: "2025-03-30",
    rating: 4.3,
    reviews: 142,
    featured: false,
    image: img("breezeline-window-8000"),
    imageAlt: "White BreezeLine window air conditioner unit with front grille",
  },
  {
    id: "breezeline-window-12000-inverter",
    name: "BreezeLine Window AC 12000 Inverter",
    category: "window-ac-units",
    price: 449,
    shortDescription:
      "Quiet 12,000 BTU inverter window unit with Wi-Fi — powerful cooling that won't spike your bills.",
    fullDescription:
      "An inverter compressor sets the BreezeLine 12000 apart from typical window units: it ramps smoothly instead of cycling on and off, so it's markedly quieter, holds temperature more precisely and uses far less energy. With 12,000 BTU it comfortably cools rooms up to 33 m². Wi-Fi control, a sleep curve and an eco mode make it the smart choice for renters and homeowners who want fixed-window cooling without major installation.",
    specs: [
      { label: "Cooling capacity", value: "12,000 BTU (3.5 kW)" },
      { label: "Room size", value: "Up to 33 m²" },
      { label: "Compressor", value: "Inverter" },
      { label: "Smart control", value: "Wi-Fi app + voice" },
      { label: "Noise level", value: "48 dB" },
      { label: "Energy class", value: "A++" },
      { label: "Window type", value: "Sash / vertical, 50–110 cm" },
      { label: "Weight", value: "31 kg" },
    ],
    inStock: true,
    createdAt: "2025-05-28",
    rating: 4.6,
    reviews: 88,
    featured: false,
    image: img("breezeline-window-12000-inverter"),
    imageAlt: "White inverter BreezeLine window air conditioner with display",
  },
  {
    id: "breezeline-slim-window-6000",
    name: "BreezeLine Slim Window AC 6000",
    category: "window-ac-units",
    price: 199,
    shortDescription:
      "Budget-friendly 6,000 BTU slim window unit — easy to fit and ideal for bedrooms up to 16 m².",
    fullDescription:
      "The most affordable way to cool a small room, the BreezeLine Slim 6000 is light, compact and fits narrow windows other units can't. Its 6,000 BTU output makes quick work of bedrooms and home offices up to 16 m², and the mechanical-plus-digital controls keep operation simple. The slim profile and included easy-fit kit mean most people have it cooling within twenty minutes of opening the box.",
    specs: [
      { label: "Cooling capacity", value: "6,000 BTU (1.8 kW)" },
      { label: "Room size", value: "Up to 16 m²" },
      { label: "Window type", value: "Sash / vertical, 45–80 cm" },
      { label: "Noise level", value: "52 dB" },
      { label: "Energy class", value: "A" },
      { label: "Dimensions", value: "40 × 33 × 30 cm" },
      { label: "Weight", value: "17 kg" },
      { label: "Plug", value: "EU / UK adapter included" },
    ],
    inStock: true,
    createdAt: "2025-04-29",
    rating: 4.1,
    reviews: 73,
    featured: false,
    image: img("breezeline-slim-window-6000"),
    imageAlt: "Small slim white BreezeLine window air conditioner unit",
  },

  // ─────────────── Tower & Pedestal Fans ───────────────
  {
    id: "zephyr-tower-fan-pro",
    name: "Zephyr Tower Fan Pro",
    category: "tower-pedestal-fans",
    price: 99,
    shortDescription:
      "Bladeless-style oscillating tower fan with 12 speeds, remote and ultra-quiet night mode.",
    fullDescription:
      "Tall, slim and beautifully quiet, the Zephyr Tower Fan Pro moves a surprising amount of air for its slender frame. Twelve speed settings and 80° oscillation spread a cool breeze across the whole room, while the night mode drops to a barely-audible 28 dB and dims the display. A handy remote tucks into the top of the unit, and the 9-hour timer means it switches itself off long after you've drifted off.",
    specs: [
      { label: "Type", value: "Oscillating tower fan" },
      { label: "Speeds", value: "12" },
      { label: "Oscillation", value: "80°" },
      { label: "Noise level", value: "From 28 dB" },
      { label: "Timer", value: "Up to 9 hours" },
      { label: "Height", value: "102 cm" },
      { label: "Power", value: "45 W" },
      { label: "Control", value: "Remote + touch panel" },
    ],
    inStock: true,
    createdAt: "2025-04-22",
    rating: 4.5,
    reviews: 263,
    featured: true,
    image: img("zephyr-tower-fan-pro"),
    imageAlt: "Tall slim white Zephyr oscillating tower fan",
  },
  {
    id: "galeforce-pedestal-fan",
    name: "GaleForce Pedestal Fan",
    category: "tower-pedestal-fans",
    price: 79,
    shortDescription:
      "Height-adjustable pedestal fan with powerful metal blades and wide 90° oscillation.",
    fullDescription:
      "When you need serious airflow, the GaleForce Pedestal Fan delivers. Five aerodynamic metal blades and a high-torque motor push a strong breeze right across the room, with 90° oscillation and an adjustable height from 1.1 m to 1.4 m so you can aim it exactly where you want it. Tilt-adjustable head, three speeds and a stable weighted base make it a dependable workhorse for living rooms, workshops and home gyms alike.",
    specs: [
      { label: "Type", value: "Pedestal fan" },
      { label: "Blade", value: "5 aluminium blades, 40 cm" },
      { label: "Speeds", value: "3" },
      { label: "Oscillation", value: "90°" },
      { label: "Height", value: "110–140 cm adjustable" },
      { label: "Noise level", value: "From 42 dB" },
      { label: "Power", value: "60 W" },
      { label: "Control", value: "Manual dial" },
    ],
    inStock: true,
    createdAt: "2025-02-28",
    rating: 4.2,
    reviews: 174,
    featured: false,
    image: img("galeforce-pedestal-fan"),
    imageAlt: "White and silver GaleForce pedestal fan on an adjustable stand",
  },
  {
    id: "aerochill-bladeless-tower-fan",
    name: "AeroChill Bladeless Tower Fan",
    category: "tower-pedestal-fans",
    price: 139,
    shortDescription:
      "Sleek bladeless tower fan with smooth, safe airflow, 10 speeds and a quiet sleep mode.",
    fullDescription:
      "The AeroChill Bladeless Tower Fan is as much a design piece as a cooling appliance. With no exposed blades it's safe around children and pets and a breeze to wipe clean. The loop amplifies a smooth, uninterrupted stream of air across ten speed settings, and the whole unit oscillates silently while the LED display dims for night use. A full-function remote and a 12-hour timer round off a genuinely premium fan.",
    specs: [
      { label: "Type", value: "Bladeless tower fan" },
      { label: "Speeds", value: "10" },
      { label: "Oscillation", value: "90°" },
      { label: "Noise level", value: "From 26 dB" },
      { label: "Timer", value: "Up to 12 hours" },
      { label: "Height", value: "100 cm" },
      { label: "Power", value: "40 W" },
      { label: "Control", value: "Remote + touch panel" },
    ],
    inStock: true,
    createdAt: "2025-06-14",
    rating: 4.6,
    reviews: 58,
    featured: false,
    image: img("aerochill-bladeless-tower-fan"),
    imageAlt: "Modern white AeroChill bladeless tower fan with loop design",
  },

  // ─────────────── Evaporative Air Coolers ───────────────
  {
    id: "oasis-evaporative-cooler-10l",
    name: "Oasis Evaporative Cooler 10L",
    category: "evaporative-coolers",
    price: 139,
    shortDescription:
      "Eco-friendly evaporative cooler with a 10L tank, ice packs and humidifying function.",
    fullDescription:
      "The Oasis Evaporative Cooler chills the air the natural way — drawing warm air through a water-soaked honeycomb pad to drop the temperature without the energy bill of refrigerated AC. A generous 10-litre tank keeps it running for up to 12 hours, and the two included ice packs give an extra cooling boost on the hottest days. It triples as a fan and a humidifier, and at just 65 W it costs pennies a day to run.",
    specs: [
      { label: "Type", value: "Evaporative air cooler" },
      { label: "Tank capacity", value: "10 litres" },
      { label: "Runtime", value: "Up to 12 hours" },
      { label: "Coverage", value: "Up to 20 m²" },
      { label: "Modes", value: "Cool / Fan / Humidify" },
      { label: "Power", value: "65 W" },
      { label: "Extras", value: "2 ice packs included" },
      { label: "Control", value: "Remote + timer" },
    ],
    inStock: true,
    createdAt: "2025-03-05",
    rating: 4.1,
    reviews: 119,
    featured: false,
    image: img("oasis-evaporative-cooler-10l"),
    imageAlt: "White Oasis evaporative air cooler with water tank on wheels",
  },
  {
    id: "oasis-pro-evaporative-cooler-25l",
    name: "Oasis Pro Evaporative Cooler 25L",
    category: "evaporative-coolers",
    price: 229,
    shortDescription:
      "Large-capacity 25L evaporative cooler for big rooms, conservatories and workshops.",
    fullDescription:
      "Built for bigger spaces, the Oasis Pro holds a huge 25 litres of water and throws cool, humidified air across rooms up to 40 m². Three cooling pads and a high-output blower make it equally at home in conservatories, garages and workshops, while the casters and integrated handle keep it easy to move. The digital panel offers four wind modes, a 7.5-hour timer and a remote so you can fine-tune comfort from across the room.",
    specs: [
      { label: "Type", value: "Evaporative air cooler" },
      { label: "Tank capacity", value: "25 litres" },
      { label: "Coverage", value: "Up to 40 m²" },
      { label: "Air flow", value: "1,200 m³/h" },
      { label: "Modes", value: "Normal / Natural / Sleep / Strong" },
      { label: "Power", value: "120 W" },
      { label: "Timer", value: "Up to 7.5 hours" },
      { label: "Control", value: "Remote + digital panel" },
    ],
    inStock: true,
    createdAt: "2025-06-10",
    rating: 4.4,
    reviews: 64,
    featured: false,
    image: img("oasis-pro-evaporative-cooler-25l"),
    imageAlt: "Large white and grey Oasis Pro evaporative cooler on castors",
  },
  {
    id: "oasis-compact-cooler-6l",
    name: "Oasis Compact Cooler 6L",
    category: "evaporative-coolers",
    price: 89,
    shortDescription:
      "Small 6L desktop evaporative cooler — personal, eco-friendly cooling for desks and bedsides.",
    fullDescription:
      "Personal cooling that goes wherever you do. The Oasis Compact 6L sits neatly on a desk or bedside table and cools your immediate space with whisper-quiet evaporative airflow. Fill the 6-litre tank, drop in the included ice pack and enjoy up to 8 hours of cool, gently humidified air. Three speeds, a soft mood light and feather-light 3 kg body make it the perfect companion for home offices and student rooms.",
    specs: [
      { label: "Type", value: "Personal evaporative cooler" },
      { label: "Tank capacity", value: "6 litres" },
      { label: "Runtime", value: "Up to 8 hours" },
      { label: "Coverage", value: "Personal / up to 10 m²" },
      { label: "Speeds", value: "3" },
      { label: "Power", value: "45 W" },
      { label: "Extras", value: "Ice pack + mood light" },
      { label: "Weight", value: "3 kg" },
    ],
    inStock: true,
    createdAt: "2025-05-24",
    rating: 4.0,
    reviews: 52,
    featured: false,
    image: img("oasis-compact-cooler-6l"),
    imageAlt: "Small compact white Oasis desktop evaporative cooler",
  },

  // ─────────────── Smart Thermostats ───────────────
  {
    id: "climatesense-smart-thermostat",
    name: "ClimateSense Smart Thermostat",
    category: "smart-thermostats",
    price: 149,
    shortDescription:
      "Learning smart thermostat with app, voice control and energy reports to cut your bills.",
    fullDescription:
      "The ClimateSense Smart Thermostat learns your routine and adjusts heating and cooling automatically to keep you comfortable while trimming energy waste. The crisp colour display shows temperature, humidity and weather at a glance, and the app delivers monthly energy reports plus geofencing that powers things down when the house is empty. Works with most combi and system boilers as well as EverCool split systems, and pairs with Alexa, Google Home and Apple Home.",
    specs: [
      { label: "Type", value: "Learning smart thermostat" },
      { label: "Connectivity", value: "Wi-Fi + Bluetooth" },
      { label: "Voice", value: "Alexa / Google / Apple Home" },
      { label: "Sensors", value: "Temperature, humidity, presence" },
      { label: "Display", value: '2.8" colour LCD' },
      { label: "Power", value: "Hardwired or USB-C" },
      { label: "Compatibility", value: "Combi / system boilers, split AC" },
      { label: "Energy reports", value: "Monthly, in-app" },
    ],
    inStock: true,
    createdAt: "2025-05-11",
    rating: 4.7,
    reviews: 203,
    featured: true,
    image: img("climatesense-smart-thermostat"),
    imageAlt:
      "Round ClimateSense smart thermostat with colour display on a wall",
  },
  {
    id: "climatesense-lite-thermostat",
    name: "ClimateSense Lite Thermostat",
    category: "smart-thermostats",
    price: 89,
    shortDescription:
      "Affordable smart thermostat with scheduling and app control — a simple energy-saving upgrade.",
    fullDescription:
      "All the essentials, none of the fuss. The ClimateSense Lite brings app control, 7-day scheduling and holiday mode to your existing heating or cooling at a wallet-friendly price. Setup takes minutes thanks to the clip-on backplate, and the clean display fits any décor. Pair it with the app to set schedules from your phone and get a gentle nudge whenever you could be saving energy.",
    specs: [
      { label: "Type", value: "Programmable smart thermostat" },
      { label: "Connectivity", value: "Wi-Fi" },
      { label: "Voice", value: "Alexa / Google" },
      { label: "Scheduling", value: "7-day programmable" },
      { label: "Display", value: '2.4" LCD' },
      { label: "Power", value: "Hardwired or 2× AA" },
      { label: "Compatibility", value: "Most 24V heating / cooling" },
      { label: "Modes", value: "Home / Away / Holiday" },
    ],
    inStock: true,
    createdAt: "2025-01-30",
    rating: 4.3,
    reviews: 97,
    featured: false,
    image: img("climatesense-lite-thermostat"),
    imageAlt: "Rectangular white ClimateSense Lite smart thermostat on a wall",
  },
];

/** New air conditioners and heat pumps first, then the existing range. */
/** Products hidden until their picture is ready. Remove an id to show it again. */
const HIDDEN_IDS = new Set([
  "haier-flexis-plus-2-5kw",
  "atlantic-takao-plus-2-5kw",
  "gree-dual-split-2-rooms",
  "kesser-12000-btu-split-set",
]);

export const products: Product[] = [...acProducts, ...budgetProducts, ...wave2Products, ...wave3Products, ...wave4Products, ...baseProducts].filter(
  (p) => !HIDDEN_IDS.has(p.id),
);

// ─────────────── Helper lookups ───────────────

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCategory(slug: CategorySlug): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryName(slug: CategorySlug): string {
  return getCategory(slug)?.name ?? slug;
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return products.filter((p) => p.category === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

/** Up to `limit` other products in the same category. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}