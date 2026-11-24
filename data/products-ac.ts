/**
 * Air conditioner, heat pump and multi-split catalogue (from the Eurocooling
 * price list, October 2026). These products are added on top of the ones in
 * data/products.ts, which merges both lists.
 *
 * Product images live in /public/products/<id>.jpg.
 */
import type { CategorySlug, Product, ProductFaq, ProductLink } from "./products";

/** Local product image path. Files live in /public/products/. */
const img = (id: string) => `/products/${id}.jpg`;

/** Date the catalogue was last refreshed (drives the "Newest" sort). */
const ADDED = "2026-10-15";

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
  faqs?: ProductFaq[];
  relatedLinks?: ProductLink[];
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
    faqs: p.faqs,
    relatedLinks: p.relatedLinks,
  };
}

export const acProducts: Product[] = [
  // ─────────────── Portable Air Conditioners ───────────────
  item({
    id: "kresicoklima-mobile-ac-9000-btu",
    name: "KresicoKlima Mobile AC 9,000 BTU",
    category: "portable-air-conditioners",
    price: 245,
    includes: "plug-and-play",
    featured: true,
    short:
      "KresicoKlima 9,000 BTU portable air conditioner with touch panel and remote control. No outdoor unit, no installation. Buy online, ships worldwide.",
    full: "The KresicoKlima 9,000 BTU mobile air conditioner is a portable AC with an exhaust hose, a touch panel and a remote control. There is no outdoor unit, so you can move it between rooms and start cooling the same day. A simple, low-cost way to cool a bedroom, home office or small living room without drilling.",
    specs: [
      ["Type", "Portable air conditioner with exhaust hose"],
      ["Cooling capacity", "9,000 BTU"],
      ["Controls", "Touch panel + remote control"],
      ["Outdoor unit", "None"],
    ],
    alt: "KresicoKlima 9,000 BTU portable air conditioner with exhaust hose",
  }),
  item({
    id: "comfee-breezy-cool-pro-9000-btu",
    name: "Comfee Breezy Cool Pro 9,000 BTU",
    category: "portable-air-conditioners",
    price: 252,
    includes: "plug-and-play",
    short:
      "Comfee Breezy Cool Pro 9,000 BTU portable air conditioner: cools, fans and dehumidifies, with app control. No outdoor unit. Ships worldwide.",
    full: "The Comfee Breezy Cool Pro is a 9,000 BTU portable air conditioner that cools, runs as a fan and dehumidifies the room. App control lets you adjust it from your phone. It uses an exhaust hose and has no outdoor unit, so setup takes minutes.",
    specs: [
      ["Type", "Portable air conditioner"],
      ["Cooling capacity", "9,000 BTU"],
      ["Modes", "Cool / Fan / Dehumidify"],
      ["Control", "App control"],
      ["Outdoor unit", "None (exhaust hose)"],
    ],
    alt: "Comfee Breezy Cool Pro 9,000 BTU portable air conditioner",
  }),
  item({
    id: "dreo-ac318s-7500-btu-portable-ac",
    name: "Dreo AC318S 7,500 BTU Portable AC",
    category: "portable-air-conditioners",
    price: 460,
    includes: "plug-and-play",
    short:
      "Dreo AC318S 7,500 BTU 3-in-1 portable air conditioner for rooms up to 15 m². Exhaust hose, no outdoor unit, no installation. Ships worldwide.",
    full: "The Dreo AC318S is a portable 3-in-1 air conditioner rated 7,500 BTU and suited to rooms up to 15 m². It uses an exhaust hose and needs no outdoor unit, which makes it a tidy choice for small bedrooms and offices.",
    specs: [
      ["Type", "Portable 3-in-1 air conditioner"],
      ["Cooling capacity", "7,500 BTU"],
      ["Room size", "Up to 15 m²"],
      ["Outdoor unit", "None (exhaust hose)"],
    ],
    alt: "Dreo AC318S 7,500 BTU portable air conditioner",
  }),
  item({
    id: "delonghi-pinguino-pac-em82",
    name: "De'Longhi Pinguino PAC EM82 Portable AC",
    category: "portable-air-conditioners",
    price: 469,
    includes: "plug-and-play",
    short:
      "De'Longhi Pinguino PAC EM82 portable air conditioner, energy class A, for small rooms. Well-known brand, no outdoor unit, no installation.",
    full: "The De'Longhi Pinguino PAC EM82 is a portable air conditioner for small rooms, with energy class A and the reliability of a well-known brand. There is no outdoor unit, so it works wherever you can run the exhaust hose.",
    specs: [
      ["Type", "Portable air conditioner"],
      ["Brand", "De'Longhi Pinguino"],
      ["Energy class", "A"],
      ["Best for", "Small rooms"],
      ["Outdoor unit", "None"],
    ],
    alt: "De'Longhi Pinguino PAC EM82 portable air conditioner",
  }),
  item({
    id: "klarstein-kraftwerk-12000-btu-portable-ac",
    name: "Klarstein Kraftwerk 12,000 BTU Portable AC",
    category: "portable-air-conditioners",
    price: 498,
    includes: "plug-and-play",
    short:
      "Klarstein Kraftwerk 12,000 BTU 5-in-1 portable air conditioner for rooms up to 59 m². Exhaust hose, no outdoor unit, no installation.",
    full: "The Klarstein Kraftwerk is a powerful 12,000 BTU portable 5-in-1 air conditioner for rooms up to 59 m². It uses an exhaust hose and has no outdoor unit, so you get strong cooling for large rooms without any installation work.",
    specs: [
      ["Type", "Portable 5-in-1 air conditioner"],
      ["Cooling capacity", "12,000 BTU"],
      ["Room size", "Up to 59 m²"],
      ["Outdoor unit", "None (exhaust hose)"],
    ],
    alt: "Klarstein Kraftwerk 12,000 BTU portable air conditioner",
  }),
  item({
    id: "portable-split-ac-outdoor-unit",
    name: "Portable Split AC with Outdoor Unit",
    category: "portable-air-conditioners",
    price: 500,
    includes: "plug-and-play",
    short:
      "Two-piece portable split air conditioner: indoor unit with display and touch buttons plus an outdoor unit joined by a hose. No window kit, no drilling.",
    full: "This portable split air conditioner has two parts: an indoor unit with a display and touch buttons, and an outdoor unit, joined by a hose. It needs no window kit and no drilling, which makes it quieter inside than a single-unit portable.",
    specs: [
      ["Type", "Portable split (indoor + outdoor unit)"],
      ["Connection", "Hose between the two units"],
      ["Controls", "Display and touch buttons"],
      ["Fitting", "No window kit and no drilling"],
    ],
    alt: "Portable split air conditioner with indoor and outdoor unit",
  }),
  item({
    id: "midea-portasplit-12000-btu",
    name: "Midea PortaSplit 12,000 BTU Portable Split",
    category: "portable-air-conditioners",
    price: 1083,
    includes: "plug-and-play",
    featured: true,
    short:
      "Midea PortaSplit 12,000 BTU portable split air conditioner and heat pump, 3.5 kW, 39 dB quiet mode, rooms up to 42 m². No drilling, no technician.",
    full: "The Midea PortaSplit is a portable split air conditioner that both cools and heats, with 3.5 kW and 12,000 BTU of capacity and class A++/A+. It suits rooms up to 42 m² and drops to a quiet 39 dB in silent mode. There is no drilling and no technician needed. It runs on 220–240V at 50Hz and ships with a European plug, so it works on 230V/50Hz supplies — including South Africa — with a simple plug adapter.",
    specs: [
      ["Type", "Portable split, cooling and heating"],
      ["Capacity", "3.5 kW (12,000 BTU), cooling and heating"],
      ["Energy class", "A++/A+"],
      ["Voltage", "220–240V"],
      ["Frequency", "50Hz"],
      ["Room size", "Up to 42 m²"],
      ["Noise level", "39 dB in silent mode"],
    ],
    alt: "Midea PortaSplit 12,000 BTU portable split air conditioner",
    faqs: [
      {
        question: "Does the Midea PortaSplit work in South Africa or outside Europe?",
        answer:
          "Yes, if your power supply is 230V at 50Hz, as in South Africa — the PortaSplit runs on 220–240V at 50Hz. It ships with a European plug, so you will need a simple plug adapter for South African sockets. Tell us your country before you order and we will confirm voltage and plug type for you.",
      },
      {
        question: "Does the PortaSplit need installation?",
        answer:
          "No. There is no drilling and no technician needed. Place the indoor unit in the room, set the outdoor module on the window bracket outside, close the window onto the flat connecting line, and plug it in.",
      },
      {
        question: "How does shipping work?",
        answer:
          "We ship worldwide, with free shipping across the EU. Before you pay, we confirm the delivery time and shipping cost for your country — just tell us where you are. We confirm every order within 24 hours. See our Shipping & Delivery page for details.",
      },
    ],
    relatedLinks: [
      {
        label: "Portable vs Split Air Conditioner: Which Suits Your Home?",
        href: "/blog/portable-vs-split-air-conditioner-europe",
      },
      { label: "Shipping & Delivery", href: "/shipping" },
      {
        label: "Midea PortaSplit Cool 8,000 BTU — cooling-only, for smaller rooms",
        href: "/products/midea-portasplit-cool-8000-btu",
      },
    ],
  }),
  item({
    id: "midea-portasplit-cool-8000-btu",
    name: "Midea PortaSplit Cool 8,000 BTU Portable Split",
    category: "portable-air-conditioners",
    price: 699,
    includes: "plug-and-play",
    short:
      "Midea PortaSplit Cool 8,000 BTU portable split air conditioner, 2.35 kW cooling-only, rooms up to about 28 m². No drilling, no technician.",
    full: "The Midea PortaSplit Cool is the cooling-only version of the PortaSplit: a portable split air conditioner with 2.35 kW (8,000 BTU) of cooling and class A++. It suits rooms up to about 28 m² and drops to a quiet 38 dB(A) in its quietest mode. It uses R290 refrigerant and the same no-drill split layout as the 12,000 BTU model — an indoor unit and a small outdoor module on a window bracket, joined by a flat line the window closes onto. There is no drilling and no technician needed.",
    specs: [
      ["Type", "Portable split, cooling only"],
      ["Capacity", "2.35 kW (8,000 BTU), cooling only"],
      ["Energy class", "A++"],
      ["Room size", "Up to about 28 m²"],
      ["Noise level", "38 dB(A) in quietest mode"],
      ["Refrigerant", "R290"],
      ["Layout", "Indoor unit + outdoor module on a window bracket"],
    ],
    alt: "Midea PortaSplit Cool 8,000 BTU portable split air conditioner",
    faqs: [
      {
        question: "Does the PortaSplit Cool heat as well as cool?",
        answer: "No — the PortaSplit Cool 8,000 BTU is cooling only. If you want heating too, the Midea PortaSplit 12,000 BTU cools and heats rooms up to 42 m².",
      },
      {
        question: "Does it need installation?",
        answer: "No. There is no drilling and no technician needed. Place the indoor unit in the room, set the small outdoor module on the window bracket outside, close the window onto the flat connecting line, and plug it in.",
      },
      {
        question: "What size room does it suit?",
        answer: "Rooms up to about 28 m². It delivers 2.35 kW (8,000 BTU) of cooling at energy class A++ and drops to 38 dB(A) in its quietest mode.",
      },
    ],
    relatedLinks: [
      {
        label: "Midea PortaSplit 12,000 BTU — cools and heats, rooms up to 42 m²",
        href: "/products/midea-portasplit-12000-btu",
      },
      { label: "Shipping & Delivery", href: "/shipping" },
    ],
  }),

  // ─────────────── Split / Wall-Mounted Air Conditioners ───────────────
  item({
    id: "mitsubishi-electric-msz-dw35vf-muz-dw35vf",
    name: "Mitsubishi Electric MSZ-DW35VF + MUZ-DW35VF",
    category: "split-systems",
    price: 564,
    includes: "equipment",
    short:
      "Mitsubishi Electric MSZ-DW35VF + MUZ-DW35VF wall split: 12,000 BTU (3.4 kW) inverter, A++/A+, R32, wifi ready, rooms up to 35 m². Sale price.",
    full: "The Mitsubishi Electric MSZ-DW35VF with outdoor unit MUZ-DW35VF is a 12,000 BTU (about 3.4 kW) inverter wall split air conditioner in class A++/A+. It uses R32 gas, is wifi ready and suits rooms up to about 35 m². The indoor unit runs at about 21 dB. Equipment only, at a sale price.",
    specs: [
      ["Type", "Wall split (indoor + outdoor unit)"],
      ["Capacity", "12,000 BTU (about 3.4 kW)"],
      ["Technology", "Inverter"],
      ["Energy class", "A++/A+"],
      ["Refrigerant", "R32"],
      ["Control", "Wifi ready"],
      ["Room size", "Up to about 35 m²"],
      ["Noise level", "Indoor unit about 21 dB"],
    ],
    alt: "Mitsubishi Electric MSZ-DW35VF wall split air conditioner",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "No — the listed price covers the equipment only; installation by a certified installer is arranged separately.",
      },
      {
        question: "What size room does it suit?",
        answer: "Rooms up to about 35 m². It delivers 12,000 BTU (about 3.4 kW) of inverter cooling and heating, so it covers a typical living room or large bedroom.",
      },
      {
        question: "How quiet is it?",
        answer: "The indoor unit runs at about 21 dB — quiet enough for a bedroom. It is wifi ready, so you can control it from your phone.",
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
  }),
  item({
    id: "samsung-windfree-elite-s2-ar70f12",
    name: "Samsung WindFree Elite S2 AR70F12",
    category: "split-systems",
    price: 893,
    includes: "equipment",
    short:
      "Samsung WindFree Elite S2 AR70F12 12,000 BTU inverter air conditioner, class A+++, R32, cooling and heating, SmartThings wifi control.",
    full: "The Samsung WindFree Elite S2 AR70F12 is a 12,000 BTU inverter air conditioner in class A+++. It cools and heats, uses R32 gas and is controlled through SmartThings wifi, so you can run it from your phone.",
    specs: [
      ["Type", "Wall split air conditioner"],
      ["Capacity", "12,000 BTU"],
      ["Technology", "Inverter"],
      ["Energy class", "A+++"],
      ["Refrigerant", "R32"],
      ["Modes", "Cooling and heating"],
      ["Control", "SmartThings wifi"],
    ],
    alt: "Samsung WindFree Elite S2 AR70F12 wall split air conditioner",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "No — the listed price covers the equipment only; installation by a certified installer is arranged separately.",
      },
      {
        question: "Does it heat as well as cool?",
        answer: "Yes — it cools and heats, using R32 gas at energy class A+++.",
      },
      {
        question: "Can I control it from my phone?",
        answer: "Yes — it is controlled through SmartThings wifi, so you can run it from your phone.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "daikin-perfera-ftxm35a-rxm35a",
    name: "Daikin Perfera FTXM35A + RXM35A",
    category: "split-systems",
    price: 1187,
    includes: "equipment",
    featured: true,
    short:
      "Daikin Perfera FTXM35A + RXM35A 3.5 kW inverter heat pump, class A+++, R32, Onecta wifi, from 19 dB, rooms up to 40 m². Up to 10 years parts warranty.",
    full: "The Daikin Perfera FTXM35A with outdoor unit RXM35A is a 3.5 kW inverter air conditioner and heat pump in class A+++. It uses R32 gas, has Onecta wifi built in and comes with a remote. The indoor unit runs from 19 dB and suits rooms up to about 40 m². Daikin offers up to 10 years parts warranty.",
    specs: [
      ["Capacity", "3.5 kW inverter, reversible (cooling and heating)"],
      ["Energy class", "A+++"],
      ["Refrigerant", "R32"],
      ["Control", "Onecta wifi built in + remote"],
      ["Noise level", "From 19 dB"],
      ["Room size", "Up to about 40 m²"],
      ["Warranty", "Up to 10 years on parts"],
    ],
    alt: "Daikin Perfera FTXM35A wall split air conditioner and heat pump",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "No — the listed price covers the equipment only; installation by a certified installer is arranged separately.",
      },
      {
        question: "What size room does it suit?",
        answer: "Rooms up to about 40 m². It is a 3.5 kW inverter heat pump, so it cools in summer and heats in winter.",
      },
      {
        question: "What warranty does it come with?",
        answer: "Daikin offers up to 10 years parts warranty on this model. The indoor unit runs from 19 dB and has Onecta wifi built in, plus a remote.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "daikin-perfera-sky-air-alpha-ftxm50a-rzag50b",
    name: "Daikin Perfera Sky Air Alpha FTXM50A + RZAG50B",
    category: "split-systems",
    price: 1939,
    includes: "equipment",
    short:
      "Daikin Perfera Sky Air Alpha FTXM50A + RZAG50B 5 kW reversible air conditioner, class A++, wifi, 3D airflow, bi-zone presence detector, from 19 dB.",
    full: "The Daikin Perfera Sky Air Alpha FTXM50A with RZAG50B is a 5 kW reversible air conditioner in class A++ with wifi. It features 3D airflow and a bi-zone presence detector, and runs from 19 dB. It needs commissioning by a certified installer.",
    specs: [
      ["Capacity", "5 kW, reversible (cooling and heating)"],
      ["Energy class", "A++"],
      ["Control", "Wifi"],
      ["Airflow", "3D airflow"],
      ["Sensor", "Bi-zone presence detector"],
      ["Noise level", "From 19 dB"],
      ["Commissioning", "By a certified installer"],
    ],
    alt: "Daikin Perfera Sky Air Alpha FTXM50A wall air conditioner",
    faqs: [
      {
        question: "Does it need professional installation?",
        answer: "Yes — it needs commissioning by a certified installer. The listed price covers the equipment only; installation is arranged separately.",
      },
      {
        question: "What size room is it for?",
        answer: "It is a 5 kW reversible unit for large rooms — it cools and heats, with 3D airflow and a bi-zone presence detector that directs air where people are.",
      },
      {
        question: "How quiet is it?",
        answer: "The indoor unit runs from 19 dB, and it has wifi control.",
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
  }),
  item({
    id: "daikin-perfera-sky-air-alpha-ftxm60a-rzag60b",
    name: "Daikin Perfera Sky Air Alpha FTXM60A + RZAG60B",
    category: "split-systems",
    price: 2966,
    includes: "equipment",
    short:
      "Daikin Perfera Sky Air Alpha FTXM60A + RZAG60B 6 kW reversible air conditioner for large rooms: class A++, wifi, 3D airflow, bi-zone presence detector.",
    full: "The Daikin Perfera Sky Air Alpha FTXM60A with RZAG60B is a 6 kW reversible air conditioner for large rooms, in class A++ with wifi. It features 3D airflow and a bi-zone presence detector, and runs from 19 dB. It needs commissioning by a certified installer.",
    specs: [
      ["Capacity", "6 kW, reversible (cooling and heating)"],
      ["Energy class", "A++"],
      ["Control", "Wifi"],
      ["Airflow", "3D airflow"],
      ["Sensor", "Bi-zone presence detector"],
      ["Noise level", "From 19 dB"],
      ["Commissioning", "By a certified installer"],
    ],
    alt: "Daikin Perfera Sky Air Alpha FTXM60A wall air conditioner",
    faqs: [
      {
        question: "Does it need professional installation?",
        answer: "Yes — it needs commissioning by a certified installer. The listed price covers the equipment only; installation is arranged separately.",
      },
      {
        question: "What size room is it for?",
        answer: "It is a 6 kW reversible unit for large rooms — the biggest Perfera Sky Air Alpha we list. It cools and heats, with 3D airflow and a bi-zone presence detector.",
      },
      {
        question: "How does it differ from the 5 kW model?",
        answer: "Same features — class A++, wifi, 3D airflow, bi-zone presence detector, from 19 dB — with 6 kW of capacity instead of 5 kW, for larger rooms.",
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
  }),
  item({
    id: "gree-single-split-pular-12",
    name: "Gree Single Split Air Conditioner (Pular 12)",
    category: "split-systems",
    price: 1700,
    includes: "installed",
    short:
      "Gree single split air conditioner, example Pular 12: 3.2 kW cooling, 3.4 kW heating, A++/A+, rooms up to 28 m², 24 dB, built-in wifi. Installed price.",
    full: "Gree is the world's largest air conditioner maker, and this single split is good value for one room. The example model Pular 12 gives 3.2 kW of cooling and 3.4 kW of heating in class A++/A+, suits rooms up to 28 m², runs at 24 dB and has wifi built in.",
    specs: [
      ["Brand", "Gree"],
      ["Example model", "Pular 12"],
      ["Cooling", "3.2 kW"],
      ["Heating", "3.4 kW"],
      ["Energy class", "A++/A+"],
      ["Room size", "Up to 28 m²"],
      ["Noise level", "24 dB"],
      ["Control", "Wifi built in"],
    ],
    alt: "Gree single split wall air conditioner indoor unit",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "Yes — the listed price includes installation where we offer it; we confirm availability for your country when we confirm your order.",
      },
      {
        question: "What size room does it suit?",
        answer: "Rooms up to 28 m². The example model Pular 12 gives 3.2 kW of cooling and 3.4 kW of heating.",
      },
      {
        question: "How quiet is it?",
        answer: "It runs at 24 dB and has wifi built in, so you can control it from your phone.",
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
  }),
  item({
    id: "daikin-sensira-2-5kw",
    name: "Daikin Sensira 2.5 kW",
    category: "split-systems",
    price: 1900,
    includes: "installed",
    short:
      "Daikin Sensira 2.5 kW inverter split air conditioner for one room: smooth airflow, high efficiency, 5 years Daikin factory warranty.",
    full: "The Daikin Sensira is the entry range of Daikin air conditioners for one room. It gives smooth airflow and high efficiency from a 2.5 kW inverter, and Daikin backs it with a 5-year factory warranty.",
    specs: [
      ["Range", "Daikin Sensira (entry range)"],
      ["Capacity", "2.5 kW inverter"],
      ["Coverage", "One room"],
      ["Warranty", "5 years Daikin factory warranty"],
    ],
    alt: "Daikin Sensira 2.5 kW wall split air conditioner",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "Yes — the listed price includes installation where we offer it; we confirm availability for your country when we confirm your order.",
      },
      {
        question: "What is the Sensira range?",
        answer: "The Sensira is the entry range of Daikin air conditioners for one room. It gives smooth airflow and high efficiency from a 2.5 kW inverter.",
      },
      {
        question: "What warranty does it come with?",
        answer: "Daikin backs it with a 5-year factory warranty.",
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
  }),
  item({
    id: "daikin-comfora-2-5kw",
    name: "Daikin Comfora 2.5 kW",
    category: "split-systems",
    price: 2300,
    includes: "installed",
    short:
      "Daikin Comfora 2.5 kW inverter split air conditioner with wifi for one room: up to A+++ in cooling, R32 gas.",
    full: "The Daikin Comfora is a mid-range Daikin split air conditioner for one room. It is a 2.5 kW inverter with wifi included, efficiency up to A+++ in cooling and R32 gas.",
    specs: [
      ["Range", "Daikin Comfora (mid-range)"],
      ["Capacity", "2.5 kW inverter"],
      ["Energy class", "Up to A+++ in cooling"],
      ["Refrigerant", "R32"],
      ["Control", "Wifi included"],
      ["Coverage", "One room"],
    ],
    alt: "Daikin Comfora 2.5 kW wall split air conditioner",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "Yes — the listed price includes installation where we offer it; we confirm availability for your country when we confirm your order.",
      },
      {
        question: "What is the Comfora range?",
        answer: "The Comfora is a mid-range Daikin split air conditioner for one room. It is a 2.5 kW inverter with wifi included, efficiency up to A+++ in cooling and R32 gas.",
      },
      {
        question: "Can I control it from my phone?",
        answer: "Yes — wifi is included, so you can control it from your phone.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "daikin-perfera-2-5kw",
    name: "Daikin Perfera 2.5 kW",
    category: "split-systems",
    price: 2950,
    includes: "installed",
    featured: true,
    short:
      "Daikin Perfera 2.5 kW split air conditioner: class A+++, from 19 dB, wifi app control, Comfort+ airflow, motion detector, up to 10 years parts warranty.",
    full: "The Daikin Perfera is an upper-mid Daikin split air conditioner for one room. It reaches class A+++, runs from 19 dB and has wifi app control, Comfort+ airflow and a motion detector. Daikin offers up to 10 years parts warranty.",
    specs: [
      ["Range", "Daikin Perfera"],
      ["Capacity", "2.5 kW"],
      ["Energy class", "A+++"],
      ["Noise level", "From 19 dB"],
      ["Control", "Wifi app control"],
      ["Features", "Comfort+ airflow, motion detector"],
      ["Warranty", "Up to 10 years on parts"],
    ],
    alt: "Daikin Perfera 2.5 kW wall split air conditioner",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "Yes — the listed price includes installation where we offer it; we confirm availability for your country when we confirm your order.",
      },
      {
        question: "What makes the Perfera different from the Sensira and Comfora?",
        answer: "The Perfera is an upper-mid Daikin split. It reaches class A+++, runs from 19 dB and adds Comfort+ airflow and a motion detector, with wifi app control.",
      },
      {
        question: "What warranty does it come with?",
        answer: "Daikin offers up to 10 years parts warranty.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "mitsubishi-electric-single-split",
    name: "Mitsubishi Electric Single Split",
    category: "split-systems",
    price: 3050,
    includes: "installed",
    short:
      "Mitsubishi Electric single split air conditioner for one room: indoor unit down to 18 dB, reliable and long-lasting, neat design.",
    full: "Mitsubishi Electric is a premium Japanese brand. This single split air conditioner for one room is very quiet, with an indoor unit down to 18 dB, and is known for being reliable and long-lasting, with a neat design.",
    specs: [
      ["Brand", "Mitsubishi Electric"],
      ["Coverage", "One room"],
      ["Noise level", "Indoor unit down to 18 dB"],
      ["Highlights", "Reliable, long-lasting, neat design"],
    ],
    alt: "Mitsubishi Electric single split wall air conditioner",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "Yes — the listed price includes installation where we offer it; we confirm availability for your country when we confirm your order.",
      },
      {
        question: "How quiet is it?",
        answer: "The indoor unit runs down to 18 dB — one of the quietest single splits we list.",
      },
      {
        question: "Why Mitsubishi Electric?",
        answer: "Mitsubishi Electric is a premium Japanese brand, known for being reliable and long-lasting, with a neat design.",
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
  }),
  item({
    id: "daikin-stylish-2-5kw",
    name: "Daikin Stylish 2.5 kW",
    category: "split-systems",
    price: 3400,
    includes: "installed",
    short:
      "Daikin Stylish 2.5 kW inverter split air conditioner, reversible, with a more stylish indoor unit than the entry ranges. For one room.",
    full: "The Daikin Stylish is a design-focused Daikin range for one room. It is a 2.5 kW reversible inverter with a more stylish indoor unit than the entry ranges.",
    specs: [
      ["Range", "Daikin Stylish"],
      ["Capacity", "2.5 kW inverter, reversible"],
      ["Coverage", "One room"],
      ["Design", "Stylish indoor unit"],
    ],
    alt: "Daikin Stylish 2.5 kW designer wall air conditioner",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "Yes — the listed price includes installation where we offer it; we confirm availability for your country when we confirm your order.",
      },
      {
        question: "Does it heat as well as cool?",
        answer: "Yes — it is a reversible 2.5 kW inverter, so it cools in summer and heats in winter.",
      },
      {
        question: "What makes it 'Stylish'?",
        answer: "It is a design-focused Daikin range, with a more stylish indoor unit than the entry ranges.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "daikin-emura-2-5kw",
    name: "Daikin Emura 2.5 kW",
    category: "split-systems",
    price: 3750,
    includes: "installed",
    short:
      "Daikin Emura 2.5 kW inverter split air conditioner, reversible, from Daikin's top design range. For one room.",
    full: "The Daikin Emura is the top design range of Daikin single-split air conditioners for one room. It is a 2.5 kW reversible inverter and the most expensive Daikin single split we list.",
    specs: [
      ["Range", "Daikin Emura (top design range)"],
      ["Capacity", "2.5 kW inverter, reversible"],
      ["Coverage", "One room"],
    ],
    alt: "Daikin Emura 2.5 kW designer wall air conditioner",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "Yes — the listed price includes installation where we offer it; we confirm availability for your country when we confirm your order.",
      },
      {
        question: "Does it heat as well as cool?",
        answer: "Yes — it is a reversible 2.5 kW inverter, so it cools in summer and heats in winter.",
      },
      {
        question: "What is the Emura range?",
        answer: "The Emura is the top design range of Daikin single-split air conditioners for one room — and the most expensive Daikin single split we list.",
      },
    ],
    relatedLinks: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),

  // ─────────────── Heat Pumps / Winter Heating ───────────────
  item({
    id: "hantech-h-pro-12000-btu-heat-pump",
    name: "HANTECH H-Pro 12,000 BTU Heat Pump Set",
    category: "heat-pumps",
    price: 599,
    includes: "equipment",
    short:
      "HANTECH H-Pro 12,000 BTU inverter heat pump set with 3.4 kW heating, class A++, wifi and remote. Budget winter heating and cooling.",
    full: "The HANTECH H-Pro is a budget 12,000 BTU inverter air conditioner set with heating of 3.4 kW, class A++, wifi and a remote. The wall bracket and cables are included.",
    specs: [
      ["Type", "Wall split heat pump set"],
      ["Capacity", "12,000 BTU inverter"],
      ["Heating", "3.4 kW"],
      ["Energy class", "A++"],
      ["Control", "Wifi + remote"],
      ["Included", "Wall bracket and cables"],
    ],
    alt: "HANTECH H-Pro 12,000 BTU wall split heat pump",
  }),
  item({
    id: "kesser-12000-btu-split-set",
    name: "KESSER 12,000 BTU Heat Pump Split Set",
    category: "heat-pumps",
    price: 670,
    includes: "equipment",
    short:
      "KESSER 12,000 BTU inverter split set with about 3.5 kW heating, class A++, wifi and remote. Quick Connect pre-filled pipes for easier fitting.",
    full: "The KESSER 12,000 BTU split set is a budget inverter heat pump with heating of about 3.5 kW, class A++, wifi and a remote. Quick Connect pre-filled pipes make it easier to fit.",
    specs: [
      ["Type", "Wall split heat pump set"],
      ["Capacity", "12,000 BTU inverter"],
      ["Heating", "About 3.5 kW"],
      ["Energy class", "A++"],
      ["Control", "Wifi + remote"],
      ["Fitting", "Quick Connect pre-filled pipes"],
    ],
    alt: "KESSER 12,000 BTU wall split heat pump set",
  }),
  item({
    id: "fujitsu-asyg09kmcf-aoyg09kmcc",
    name: "Fujitsu ASYG09KMCF + AOYG09KMCC Heat Pump",
    category: "heat-pumps",
    price: 767,
    includes: "equipment",
    short:
      "Fujitsu ASYG09KMCF + AOYG09KMCC heat pump split: 2.8 kW heating, SCOP 4.1, class A+ heating and A++ cooling, wifi, indoor unit from 20 dB.",
    full: "The Fujitsu ASYG09KMCF with outdoor unit AOYG09KMCC is a wall split heat pump with 2.8 kW nominal heating and SCOP 4.1. It is class A+ in heating and A++ in cooling, has wifi control and an indoor unit from 20 dB.",
    specs: [
      ["Type", "Wall split heat pump"],
      ["Heating", "2.8 kW nominal"],
      ["SCOP", "4.1"],
      ["Energy class", "A+ heating, A++ cooling"],
      ["Control", "Wifi"],
      ["Noise level", "Indoor unit from 20 dB"],
    ],
    alt: "Fujitsu ASYG09KMCF wall split heat pump",
  }),
  item({
    id: "midea-xtreme-save-pro-09",
    name: "Midea Xtreme Save Pro 09 (2.6 kW) Heat Pump",
    category: "heat-pumps",
    price: 789,
    includes: "equipment",
    featured: true,
    short:
      "Midea Xtreme Save Pro 09 (2.6 kW) heat pump split: 3.2 kW heating, SCOP 4.6, indoor unit 19-37 dB. A popular low-price winter model.",
    full: "The Midea Xtreme Save Pro 09 (2.6 kW) is a heat pump split with 3.2 kW nominal heating and a heating efficiency of SCOP 4.6. The indoor unit runs between 19 and 37 dB. It is a popular low-price winter heating model.",
    specs: [
      ["Type", "Wall split heat pump"],
      ["Model size", "2.6 kW"],
      ["Heating", "3.2 kW nominal"],
      ["SCOP", "4.6"],
      ["Noise level", "Indoor unit 19 to 37 dB"],
    ],
    alt: "Midea Xtreme Save Pro 09 wall split heat pump",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "No — the listed price covers the equipment only; installation by a certified installer is arranged separately.",
      },
      {
        question: "How efficient is it for winter heating?",
        answer: "It heats at 3.2 kW nominal with SCOP 4.6 — about 4.6 kW of heat for every 1 kW of electricity over the heating season. It is a popular low-price winter heating model.",
      },
      {
        question: "Does it cool in summer too?",
        answer: "Yes — it is a reversible heat pump split, so it cools in summer and heats in winter. The indoor unit runs between 19 and 37 dB.",
      },
    ],
    relatedLinks: [
      {
        label: "Air Source Heat Pump Winter Heating in Europe: Costs, Savings and Practical Tips",
        href: "/blog/air-source-heat-pump-winter-heating-costs-europe",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "hisense-energy-pro-x-2-5kw",
    name: "Hisense Energy Pro X 2.5 kW Heat Pump",
    category: "heat-pumps",
    price: 886,
    includes: "equipment",
    featured: true,
    short:
      "Hisense Energy Pro X 2.5 kW heat pump: 3.2 kW heating, SCOP 5.6, class A+++ in heating and cooling. Very efficient for the price.",
    full: "The Hisense Energy Pro X 2.5 kW is a heat pump split with 3.2 kW nominal heating and SCOP 5.6, in class A+++ for both heating and cooling. It is very efficient for the price.",
    specs: [
      ["Type", "Wall split heat pump"],
      ["Model size", "2.5 kW"],
      ["Heating", "3.2 kW nominal"],
      ["SCOP", "5.6"],
      ["Energy class", "A+++ heating and cooling"],
    ],
    alt: "Hisense Energy Pro X 2.5 kW wall split heat pump",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "No — the listed price covers the equipment only; installation by a certified installer is arranged separately.",
      },
      {
        question: "How efficient is it?",
        answer: "Very — SCOP 5.6 with class A+++ for both heating and cooling. That is one of the highest heating efficiencies in our range for the price.",
      },
      {
        question: "Does it cool in summer too?",
        answer: "Yes — it is a reversible heat pump, so it cools in summer and heats in winter.",
      },
    ],
    relatedLinks: [
      {
        label: "Air Source Heat Pump Winter Heating in Europe: Costs, Savings and Practical Tips",
        href: "/blog/air-source-heat-pump-winter-heating-costs-europe",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "haier-flexis-plus-2-5kw",
    name: "Haier Flexis Plus 2.5 kW Heat Pump",
    category: "heat-pumps",
    price: 933,
    includes: "equipment",
    short:
      "Haier Flexis Plus 2.5 kW inverter heat pump: 3.2 kW heating (0.8-4.2 kW range), SCOP 4.6, cooling SEER 8.5. A heat pump at an entry price.",
    full: "The Haier Flexis Plus 2.5 kW is an inverter heat pump that heats at 3.2 kW (range 0.8 to 4.2 kW) with SCOP 4.6 and a cooling efficiency of SEER 8.5. It is a heat pump at an entry price.",
    specs: [
      ["Type", "Wall split inverter heat pump"],
      ["Model size", "2.5 kW"],
      ["Heating", "3.2 kW (0.8 to 4.2 kW range)"],
      ["SCOP", "4.6"],
      ["Cooling efficiency", "SEER 8.5"],
    ],
    alt: "Haier Flexis Plus 2.5 kW wall split heat pump",
  }),
  item({
    id: "toshiba-shorai-edge-ras-b10g3kvsg-e",
    name: "Toshiba Shorai Edge RAS-B10G3KVSG-E",
    category: "heat-pumps",
    price: 999,
    includes: "equipment",
    short:
      "Toshiba Shorai Edge RAS-B10G3KVSG-E heat pump: 2.5 kW cooling, 3.2 kW heating, SCOP 5.1, class A+++ (COP 4.57). Efficient winter heating.",
    full: "The Toshiba Shorai Edge RAS-B10G3KVSG-E is a heat pump with 2.5 kW of cooling and 3.2 kW of heating. Heating efficiency is SCOP 5.1 in class A+++ (COP 4.57), which makes it efficient for winter heating.",
    specs: [
      ["Type", "Wall split heat pump"],
      ["Cooling", "2.5 kW"],
      ["Heating", "3.2 kW"],
      ["SCOP", "5.1"],
      ["Energy class", "A+++ (COP 4.57)"],
    ],
    alt: "Toshiba Shorai Edge RAS-B10G3KVSG-E wall split heat pump",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "No — the listed price covers the equipment only; installation by a certified installer is arranged separately.",
      },
      {
        question: "How efficient is it for winter heating?",
        answer: "Heating efficiency is SCOP 5.1 in class A+++ (COP 4.57), which makes it efficient for winter heating. It heats at 3.2 kW and cools at 2.5 kW.",
      },
      {
        question: "Does it cool in summer too?",
        answer: "Yes — it is a reversible heat pump, so it cools at 2.5 kW in summer and heats at 3.2 kW in winter.",
      },
    ],
    relatedLinks: [
      {
        label: "Air Source Heat Pump Winter Heating in Europe: Costs, Savings and Practical Tips",
        href: "/blog/air-source-heat-pump-winter-heating-costs-europe",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "panasonic-etherea-z-2-5kw-cs-z25",
    name: "Panasonic Etherea Z 2.5 kW (CS-Z25 kit)",
    category: "heat-pumps",
    price: 1141,
    includes: "equipment",
    short:
      "Panasonic Etherea Z 2.5 kW (CS-Z25) heat pump: 2.5 kW cooling, 3.4 kW heating, SCOP 5.2, A+++, from 19 dB, Nanoe X air purifying.",
    full: "The Panasonic Etherea Z 2.5 kW (CS-Z25 kit) is a heat pump with 2.5 kW of cooling and 3.4 kW of heating, SCOP 5.2 and class A+++. The indoor unit runs from 19 dB and includes the Nanoe X air purifying function.",
    specs: [
      ["Type", "Wall split heat pump"],
      ["Cooling", "2.5 kW"],
      ["Heating", "3.4 kW"],
      ["SCOP", "5.2"],
      ["Energy class", "A+++"],
      ["Noise level", "Indoor unit from 19 dB"],
      ["Air purifying", "Nanoe X"],
    ],
    alt: "Panasonic Etherea Z 2.5 kW wall split heat pump",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "No — the listed price covers the equipment only; installation by a certified installer is arranged separately.",
      },
      {
        question: "How efficient is it for winter heating?",
        answer: "It heats at 3.4 kW with SCOP 5.2 in class A+++. The indoor unit runs from 19 dB.",
      },
      {
        question: "What is Nanoe X?",
        answer: "Nanoe X is Panasonic's air purifying function, included in this model. It also cools at 2.5 kW in summer.",
      },
    ],
    relatedLinks: [
      {
        label: "Air Source Heat Pump Winter Heating in Europe: Costs, Savings and Practical Tips",
        href: "/blog/air-source-heat-pump-winter-heating-costs-europe",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "mitsubishi-electric-msz-ap25vgk-muz-ap25vg",
    name: "Mitsubishi Electric MSZ-AP25VGK + MUZ-AP25VG",
    category: "heat-pumps",
    price: 1149,
    includes: "equipment",
    short:
      "Mitsubishi Electric MSZ-AP25VGK + MUZ-AP25VG heat pump: heating works down to -15 °C, about 3.2 kW, SCOP 4.8, SEER 8.6, wifi, remote and timer.",
    full: "The Mitsubishi Electric MSZ-AP25VGK with outdoor unit MUZ-AP25VG is a heat pump whose heating works down to -15 °C outside. It heats at about 3.2 kW with SCOP 4.8 and cools at SEER 8.6, and comes with wifi, a remote and a timer.",
    specs: [
      ["Type", "Wall split heat pump"],
      ["Heating", "About 3.2 kW"],
      ["Outdoor temperature", "Heating works down to -15 °C"],
      ["SCOP", "4.8"],
      ["Cooling efficiency", "SEER 8.6"],
      ["Control", "Wifi, remote and timer"],
    ],
    alt: "Mitsubishi Electric MSZ-AP25VGK wall split heat pump",
  }),
  item({
    id: "atlantic-takao-plus-2-5kw",
    name: "Atlantic Takao Plus 2.5 kW Heat Pump",
    category: "heat-pumps",
    price: 1229,
    includes: "equipment",
    short:
      "Atlantic Takao Plus 2.5 kW air-to-air heat pump: 2.8 kW heating (3.7 kW at -7 °C), SCOP 5.1, connectable. Price without commissioning.",
    full: "The Atlantic Takao Plus 2.5 kW is an air-to-air heat pump with 2.8 kW nominal heating (3.7 kW at -7 °C) and SCOP 5.1. It is connectable. The price is without commissioning.",
    specs: [
      ["Type", "Air-to-air heat pump"],
      ["Heating", "2.8 kW nominal (3.7 kW at -7 °C)"],
      ["SCOP", "5.1"],
      ["Control", "Connectable"],
    ],
    alt: "Atlantic Takao Plus 2.5 kW wall split heat pump",
  }),
  item({
    id: "olimpia-splendid-unico-heat-pump",
    name: "Olimpia Splendid Unico Heat Pump (Monoblock)",
    category: "heat-pumps",
    price: 1510,
    includes: "equipment",
    short:
      "Olimpia Splendid Unico monoblock heat pump: heating and cooling with no outdoor unit. Needs two holes in the wall. Best for mild winters.",
    full: "The Olimpia Splendid Unico is a monoblock heat pump that heats and cools in one unit, with no outdoor unit, but it needs two holes in the wall. Heating is about 1.6 to 2.7 kW. It works well only down to about +5 °C outside, so it is best for mild winters.",
    specs: [
      ["Type", "Monoblock heat pump, no outdoor unit"],
      ["Heating", "About 1.6 to 2.7 kW"],
      ["Outdoor temperature", "Works well down to about +5 °C"],
      ["Installation", "Needs two holes in the wall"],
      ["Best for", "Mild winters"],
    ],
    alt: "Olimpia Splendid Unico monoblock heat pump",
  }),
  item({
    id: "daikin-stylish-ftxa25-rxa25a",
    name: "Daikin Stylish FTXA25 + RXA25A",
    category: "heat-pumps",
    price: 1547,
    includes: "equipment",
    short:
      "Daikin Stylish FTXA25 + RXA25A heat pump: 2.8 kW heating, SCOP about 5.15, class A+++ heating and cooling, design indoor unit with Onecta wifi.",
    full: "The Daikin Stylish FTXA25 with outdoor unit RXA25A is a heat pump with 2.8 kW nominal heating and SCOP of about 5.15, in class A+++ for heating and cooling. The design indoor unit has Onecta wifi.",
    specs: [
      ["Type", "Wall split heat pump"],
      ["Heating", "2.8 kW nominal"],
      ["SCOP", "About 5.15"],
      ["Energy class", "A+++ heating and cooling"],
      ["Control", "Onecta wifi"],
      ["Design", "Design indoor unit"],
    ],
    alt: "Daikin Stylish FTXA25 designer wall heat pump",
  }),
  item({
    id: "mitsubishi-kirigamine-style-msz-ln25vgv",
    name: "Mitsubishi Kirigamine Style MSZ-LN25VGV + MUZ-LN25VG",
    category: "heat-pumps",
    price: 1659,
    includes: "equipment",
    featured: true,
    short:
      "Mitsubishi Electric Kirigamine Style MSZ-LN25VGV + MUZ-LN25VG: premium design heat pump, SCOP 5.2, SEER 10.5, very quiet and efficient in cold weather.",
    full: "The Mitsubishi Electric Kirigamine Style MSZ-LN25VGV with outdoor unit MUZ-LN25VG is a premium design heat pump. It heats at 3.2 kW nominal (up to 5.4 kW) with SCOP 5.2 and cools at SEER 10.5. It is very quiet and efficient in cold weather.",
    specs: [
      ["Type", "Premium design wall split heat pump"],
      ["Heating", "3.2 kW nominal (up to 5.4 kW)"],
      ["SCOP", "5.2"],
      ["Cooling efficiency", "SEER 10.5"],
      ["Noise level", "Very quiet"],
    ],
    alt: "Mitsubishi Electric Kirigamine Style MSZ-LN25VGV wall heat pump",
    faqs: [
      {
        question: "Does the price include installation?",
        answer: "No — the listed price covers the equipment only; installation by a certified installer is arranged separately.",
      },
      {
        question: "How does it perform in cold weather?",
        answer: "It is designed for it: heating is 3.2 kW nominal (up to 5.4 kW) with SCOP 5.2, and it stays efficient in cold weather. Cooling efficiency is SEER 10.5.",
      },
      {
        question: "How quiet is it?",
        answer: "It is a very quiet unit, and a premium design model — the Kirigamine Style is Mitsubishi Electric's design-led heat pump.",
      },
    ],
    relatedLinks: [
      {
        label: "Air Source Heat Pump Winter Heating in Europe: Costs, Savings and Practical Tips",
        href: "/blog/air-source-heat-pump-winter-heating-costs-europe",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  }),
  item({
    id: "toshiba-seiya-single-split",
    name: "Toshiba Seiya / Seiya+ Single Split",
    category: "heat-pumps",
    price: 2000,
    includes: "installed",
    short:
      "Toshiba Seiya / Seiya+ single split heat pump for one room: heating efficiency up to SCOP 4.6, class A++. Price includes installation.",
    full: "The Toshiba Seiya / Seiya+ is a popular Toshiba heat pump for one room. Heating efficiency reaches SCOP 4.6 and it is class A++.",
    specs: [
      ["Type", "Wall split heat pump, single split"],
      ["SCOP", "Up to 4.6"],
      ["Energy class", "A++"],
      ["Coverage", "One room"],
    ],
    alt: "Toshiba Seiya single split wall heat pump",
  }),

  // ─────────────── Multi-Split Systems ───────────────
  item({
    id: "daikin-perfera-ftxm35a-indoor-unit",
    name: "Daikin Perfera FTXM35A Indoor Unit",
    category: "multi-split-systems",
    price: 583,
    includes: "equipment",
    short:
      "Daikin Perfera FTXM35A 3.5 kW reversible indoor unit for multi-split systems. Up to A+++, dual flaps, motion detector, app control. Indoor unit only.",
    full: "The Daikin Perfera FTXM35A is a 3.5 kW reversible indoor unit for a multi-split system. It reaches up to A+++ efficiency, has dual flaps for even temperature, a motion detector and app control. This is the indoor unit only.",
    specs: [
      ["Type", "Wall indoor unit for multi-split (indoor unit only)"],
      ["Capacity", "3.5 kW, reversible (cooling and heating)"],
      ["Efficiency", "Up to A+++"],
      ["Airflow", "Dual flaps for even temperature"],
      ["Sensor", "Motion detector"],
      ["Control", "App control"],
    ],
    alt: "Daikin Perfera FTXM35A wall indoor unit for multi-split",
  }),
  item({
    id: "gree-dual-split-2-rooms",
    name: "Gree Dual Split (2 Indoor Units)",
    category: "multi-split-systems",
    price: 3000,
    includes: "installed",
    short:
      "Gree dual split system: one outdoor unit and two indoor units for two rooms. Gree inverter technology, A+++ models available, wifi, R32.",
    full: "This Gree dual split system runs two indoor units from one outdoor unit, for two rooms. It uses Gree inverter technology, with class A+++ models available, wifi and R32 gas.",
    specs: [
      ["Type", "Multi-split, 1 outdoor + 2 indoor units"],
      ["Coverage", "Two rooms"],
      ["Technology", "Gree inverter"],
      ["Energy class", "A+++ models available"],
      ["Control", "Wifi"],
      ["Refrigerant", "R32"],
    ],
    alt: "Gree dual split air conditioner with two indoor units",
  }),
  item({
    id: "daikin-multi-split-2-rooms",
    name: "Daikin Multi-Split, 2 Rooms",
    category: "multi-split-systems",
    price: 4250,
    includes: "installed",
    featured: true,
    short:
      "Daikin multi-split for 2 rooms: one outdoor unit with 2 indoor units (Comfora or Perfera) that cool and heat two rooms independently. 5-year warranty.",
    full: "This Daikin multi-split system has one outdoor unit with 2 indoor units, either Comfora or Perfera. It cools and heats two rooms independently. Daikin gives a 5-year factory warranty.",
    specs: [
      ["Type", "Multi-split, 1 outdoor + 2 indoor units"],
      ["Indoor units", "Daikin Comfora or Perfera"],
      ["Coverage", "Two rooms, controlled independently"],
      ["Warranty", "5 years Daikin factory warranty"],
    ],
    alt: "Daikin multi-split system with two indoor units",
  }),
  item({
    id: "daikin-multi-split-3-5-rooms",
    name: "Daikin Multi-Split, 3 to 5 Rooms",
    category: "multi-split-systems",
    price: 7000,
    includes: "installed",
    short:
      "Daikin multi-split for 3 to 5 rooms: one outdoor unit with 3 to 5 indoor units (Comfora or Perfera). Price from €7,000, depending on rooms and total power.",
    full: "This Daikin multi-split system has one outdoor unit with 3 to 5 indoor units, either Comfora or Perfera. The price depends on the number of rooms and the total power, and starts from €7,000.",
    specs: [
      ["Type", "Multi-split, 1 outdoor + 3 to 5 indoor units"],
      ["Indoor units", "Daikin Comfora or Perfera"],
      ["Coverage", "Three to five rooms"],
      ["Price", "From €7,000, depends on rooms and total power"],
    ],
    alt: "Daikin multi-split system for three to five rooms",
  }),
];