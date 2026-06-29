/**
 * Product catalogue + category metadata for CoolEurope Store.
 *
 * All prices are in EUR (€). Images are royalty-free Unsplash placeholders that
 * have been verified to load (HTTP 200). They intentionally reuse a small,
 * cooling-themed set — swap each `image` URL for your own product photography
 * before launch. The <SmartImage> component also shows a branded fallback if
 * any image ever fails to load.
 */

export type CategorySlug =
  | "portable-air-conditioners"
  | "split-systems"
  | "window-ac-units"
  | "tower-pedestal-fans"
  | "evaporative-coolers"
  | "smart-thermostats";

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
}

// ── Verified-working Unsplash placeholder images (cooling-themed) ──
const IMG = {
  ac: "https://images.unsplash.com/photo-1635048424329-a9bfb146d7aa?auto=format&fit=crop&w=1200&q=80",
  fan: "https://images.unsplash.com/photo-1565363887715-8884629e09ee?auto=format&fit=crop&w=1200&q=80",
  cooler:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80",
  thermostat:
    "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80",
  room: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
} as const;

export const categories: Category[] = [
  {
    slug: "portable-air-conditioners",
    name: "Portable Air Conditioners",
    shortName: "Portable ACs",
    description:
      "Wheel-around cooling power for any room — no installation, just plug in and chill.",
    image: IMG.ac,
  },
  {
    slug: "split-systems",
    name: "Split & Wall-Mounted Systems",
    shortName: "Split Systems",
    description:
      "Whisper-quiet, high-efficiency cooling and heating for whole rooms, all year round.",
    image: IMG.room,
  },
  {
    slug: "window-ac-units",
    name: "Window AC Units",
    shortName: "Window ACs",
    description:
      "Compact, powerful and budget-friendly cooling that fits neatly in your window frame.",
    image: IMG.ac,
  },
  {
    slug: "tower-pedestal-fans",
    name: "Tower & Pedestal Fans",
    shortName: "Fans",
    description:
      "Sleek, oscillating airflow with smart controls — cool a room for pennies a day.",
    image: IMG.fan,
  },
  {
    slug: "evaporative-coolers",
    name: "Evaporative Air Coolers",
    shortName: "Air Coolers",
    description:
      "Eco-friendly evaporative cooling that uses up to 90% less energy than traditional AC.",
    image: IMG.cooler,
  },
  {
    slug: "smart-thermostats",
    name: "Smart Thermostats",
    shortName: "Thermostats",
    description:
      "Take control of your climate from anywhere and cut your energy bills automatically.",
    image: IMG.thermostat,
  },
];

export const products: Product[] = [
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
    image: IMG.ac,
    imageAlt:
      "White Arctic Breeze 9000 portable air conditioner on castor wheels in a living room",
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
    image: IMG.room,
    imageAlt:
      "Polar Pro 12000 portable air conditioner with digital display in a modern apartment",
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
    image: IMG.cooler,
    imageAlt:
      "Compact FrostMate Mini portable air conditioner in a tidy home office",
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
    image: IMG.thermostat,
    imageAlt:
      "Premium Glacier Max dual-hose portable air conditioner in a bright open-plan room",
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
    image: IMG.ac,
    imageAlt: "EverCool wall-mounted split air conditioning unit above a window",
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
    image: IMG.room,
    imageAlt:
      "Slimline EverCool 5kW indoor split unit mounted on a living room wall",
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
    image: IMG.ac,
    imageAlt:
      "Two EverCool indoor split units in adjacent rooms of a modern home",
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
    image: IMG.room,
    imageAlt: "BreezeLine window-mounted air conditioner fitted in a sash window",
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
    image: IMG.ac,
    imageAlt: "Inverter BreezeLine window air conditioner with digital display",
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
    image: IMG.fan,
    imageAlt: "Slim Zephyr oscillating tower fan in a bright living room",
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
    image: IMG.fan,
    imageAlt: "GaleForce metal-bladed pedestal fan on an adjustable stand",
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
    image: IMG.cooler,
    imageAlt: "Oasis evaporative air cooler with water tank in a sunlit room",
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
    image: IMG.cooler,
    imageAlt: "Large Oasis Pro evaporative cooler on castors in a conservatory",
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
    image: IMG.thermostat,
    imageAlt:
      "ClimateSense round smart thermostat mounted on a wall showing temperature",
  },
  {
    id: "climatesense-lite-thermostat",
    name: "ClimateSense Lite Thermostat",
    category: "smart-thermostats",
    price: 89,
    shortDescription:
      "Affordable smart thermostat with scheduling and app control — a simple energy-saving upgrade.",
    fullDescription:
      "All the essentials, none of the fuss. The ClimateSense Lite brings app control, 7-day scheduling and holiday mode to your existing heating or cooling at a wallet-friendly price. Setup takes minutes thanks to the clip-on backplate, and the clean monochrome display fits any décor. Pair it with the app to set schedules from your phone and get a gentle nudge whenever you could be saving energy.",
    specs: [
      { label: "Type", value: "Programmable smart thermostat" },
      { label: "Connectivity", value: "Wi-Fi" },
      { label: "Voice", value: "Alexa / Google" },
      { label: "Scheduling", value: "7-day programmable" },
      { label: "Display", value: '2.4" monochrome LCD' },
      { label: "Power", value: "Hardwired or 2× AA" },
      { label: "Compatibility", value: "Most 24V heating / cooling" },
      { label: "Modes", value: "Home / Away / Holiday" },
    ],
    inStock: true,
    createdAt: "2025-01-30",
    rating: 4.3,
    reviews: 97,
    featured: false,
    image: IMG.thermostat,
    imageAlt:
      "ClimateSense Lite smart thermostat with monochrome display on a wall",
  },
];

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
