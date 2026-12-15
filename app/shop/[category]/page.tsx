import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import {
  categories,
  getCategory,
  getProductsByCategory,
  type CategorySlug,
} from "@/data/products";
import { site } from "@/lib/site";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";
import { ArrowRightIcon } from "@/components/icons";

// Pre-render every category page at build time. Every category slug is listed
// here, so any other slug should 404 rather than render on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

interface CategoryContent {
  /** SEO title (the layout template appends " | Eurocooling"). */
  title: string;
  /**
   * Meta description template. {count} and {from} are replaced with the live
   * product count and lowest price in the category, so the copy never goes
   * stale as the catalogue grows.
   */
  description: string;
  /** Intro paragraphs shown under the H1. Same {count} / {from} tokens. */
  intro: string[];
  faqs: { question: string; answer: string }[];
  /** Guides worth reading before buying in this category. */
  guides: { label: string; href: string }[];
}

const categoryContent: Record<CategorySlug, CategoryContent> = {
  "portable-air-conditioners": {
    title: "Portable Air Conditioners",
    description:
      "Shop {count} portable air conditioners from €{from} — Midea PortaSplit, Comfee, Klarstein, De'Longhi and more. No installation, plug in and cool. Ships worldwide.",
    intro: [
      "Portable air conditioners are the fastest way to cool a room: no installer, no drilling, no waiting. Our range covers {count} models from €{from} — compact 7,000 BTU units for bedrooms up to about 25 m², powerful 12,000–14,000 BTU units for living rooms and open-plan spaces, and the Midea PortaSplit, a two-piece portable split that cools and heats with no exhaust hose at all.",
      "Most units roll on castors and vent through a window hose, so you can move cooling from room to room as the day goes on. Before you buy, check the room size on the product page and size up if the room is very sunny or has high ceilings. We ship worldwide and confirm voltage, plug type and delivery time for your country before you pay.",
    ],
    faqs: [
      {
        question: "What size portable air conditioner do I need?",
        answer:
          "Match the BTU rating to your room: 7,000 BTU suits bedrooms up to about 18–25 m², 9,000–12,000 BTU covers living rooms up to about 35 m², and 14,000 BTU handles open-plan spaces up to about 45 m². Each product page lists the room size it suits — check it before you buy, and size up if the room is very sunny or has high ceilings.",
      },
      {
        question: "Do portable air conditioners need installation?",
        answer:
          "No fixed installation. A standard portable unit vents hot air through a hose to a window, using the window kit supplied. The Midea PortaSplit is different: it is a two-piece portable split with a small outdoor module on a window bracket and no exhaust hose, and needs no drilling at all.",
      },
      {
        question: "Portable or split air conditioner — which is better?",
        answer:
          "Portables win on flexibility and price: no installer, no drilling, and you can move the unit between rooms. Fixed splits are quieter indoors, more energy-efficient and better for large rooms you cool every day. If you rent or want cooling this week, start portable; if you own and cool one room all summer, a split pays back over time.",
      },
    ],
    guides: [
      {
        label: "Portable vs Split Air Conditioner: Which Suits Your Home?",
        href: "/blog/portable-vs-split-air-conditioner-europe",
      },
      {
        label: "Midea PortaSplit Explained: The Air Conditioner That Needs No Drilling",
        href: "/blog/midea-portasplit-explained",
      },
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
    ],
  },
  "split-systems": {
    title: "Split & Wall-Mounted Air Conditioners",
    description:
      "Shop {count} split air conditioners from €{from} — Daikin, Mitsubishi Electric, Samsung, Gree and EverCool inverter splits that cool and heat. Ships worldwide.",
    intro: [
      "A wall-mounted split system is the quietest, most efficient way to cool — and heat — a single room, all year round. Our {count} split systems run from €{from} and include Daikin, Mitsubishi Electric, Samsung, Gree and EverCool, from compact 2.5 kW units for bedrooms to 6 kW systems for large open-plan living spaces.",
      "Most are reversible inverter heat pumps, so the same unit cools in summer and heats in winter at energy classes up to A+++. Splits need a certified installer — some of our prices include installation and some cover equipment only, and the product page always says which. Tell us your country and we confirm installation availability, voltage and delivery before you pay.",
    ],
    faqs: [
      {
        question: "Do split air conditioners need professional installation?",
        answer:
          "Yes. A split system has an indoor and an outdoor unit joined by refrigerant pipework, so it must be installed and commissioned by a certified installer. Some of our prices cover equipment only and some include installation — the product page states which, and we confirm installation availability for your country when we confirm your order.",
      },
      {
        question: "Do split systems heat as well as cool?",
        answer:
          "Most of the splits we sell are reversible heat pumps: they cool in summer and heat efficiently in winter from the same unit. Check the product page — it lists heating capacity where the model heats.",
      },
      {
        question: "What size split system do I need?",
        answer:
          "As a rough guide, 2.5 kW suits a bedroom or small room up to about 25 m², 3.5 kW covers a living room up to about 35–40 m², and 5–6 kW handles large open-plan spaces. Our sizing guide walks through it room by room.",
      },
    ],
    guides: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "Air Conditioning Installation and Maintenance: European Guide",
        href: "/blog/air-conditioning-installation-maintenance-europe",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  },
  "heat-pumps": {
    title: "Heat Pumps for Winter Heating",
    description:
      "Shop {count} air-to-air heat pumps from €{from} — Daikin, Mitsubishi, Panasonic, Toshiba, Hisense and Midea, SCOP up to 5.6. Efficient winter heating. Ships worldwide.",
    intro: [
      "Air-to-air heat pumps heat your home for a fraction of the cost of electric heaters — a SCOP of 5 means about 5 kW of heat for every 1 kW of electricity. Our {count} heat pumps run from €{from} and cover Hisense, Midea, Toshiba, Panasonic, Fujitsu, Mitsubishi Electric and Daikin, with heating outputs up to 3.4 kW and SCOP ratings from 4.1 to 5.6.",
      "Every model is reversible, so it cools in summer too. Check the outdoor temperature range on the product page: most of our heat pumps keep working well below freezing, while monoblock models suit milder winters. We ship worldwide and confirm voltage, plug type and delivery time for your country before you pay.",
    ],
    faqs: [
      {
        question: "What is SCOP and why does it matter?",
        answer:
          "SCOP is the seasonal coefficient of performance: how much heat a heat pump delivers per unit of electricity over a whole heating season. A SCOP of 5 means roughly 5 kW of heat for every 1 kW of electricity. The higher the SCOP, the lower your heating bills — our models range from SCOP 4.1 to 5.6, and each product page lists its rating.",
      },
      {
        question: "Do air-to-air heat pumps work in cold winters?",
        answer:
          "It depends on the model. Most of our heat pumps keep heating well below freezing — for example, the Mitsubishi Electric MSZ-AP25VGK heats down to −15 °C outside. Monoblock units like the Olimpia Splendid Unico suit mild winters (down to about +5 °C). Check the outdoor temperature range on the product page before you buy.",
      },
      {
        question: "Do heat pumps cool in summer too?",
        answer:
          "Yes. Every air-to-air heat pump we sell is reversible: it cools in summer and heats in winter, so one unit covers the whole year. Cooling capacities and energy classes are listed on each product page.",
      },
    ],
    guides: [
      {
        label: "Air Source Heat Pump Winter Heating in Europe: Costs, Savings and Practical Tips",
        href: "/blog/air-source-heat-pump-winter-heating-costs-europe",
      },
      {
        label: "EU Energy Labels for Air Conditioners Explained",
        href: "/blog/eu-energy-label-air-conditioners-explained",
      },
    ],
  },
  "multi-split-systems": {
    title: "Multi-Split Air Conditioners",
    description:
      "Multi-split air conditioners for 2 to 5 rooms from one outdoor unit — Daikin Comfora and Perfera systems with independent room control. Ships worldwide.",
    intro: [
      "A multi-split system cools and heats several rooms from a single outdoor unit — one box outside, an indoor unit in each room, each controlled on its own. Our Daikin multi-split range covers two rooms from €4,250 and three to five rooms from €7,000, with Comfora or Perfera indoor units and a 5-year Daikin factory warranty.",
      "A separate Perfera indoor unit is also available for extending an existing multi-split system. Multi-splits need a certified installer, and our complete systems include installation where we offer it — we confirm availability for your country when we confirm your order.",
    ],
    faqs: [
      {
        question: "How does a multi-split system work?",
        answer:
          "One outdoor unit serves two or more indoor units, each in a different room. Each indoor unit is controlled independently, so one room can cool while another heats — or stays off. Our Daikin multi-splits cover 2 rooms, or 3 to 5 rooms from a single outdoor unit.",
      },
      {
        question: "Do multi-split systems need professional installation?",
        answer:
          "Yes. Like single splits, multi-splits need refrigerant pipework between the indoor and outdoor units, so installation and commissioning must be done by a certified installer. Our complete multi-split systems include installation where we offer it — we confirm availability for your country when we confirm your order.",
      },
      {
        question: "Can I add rooms later?",
        answer:
          "That depends on the outdoor unit's capacity and how many indoor units it supports. Our 3-to-5-room Daikin system is sized for up to five indoor units — tell us how many rooms you want to cover and we will confirm the right setup before you order.",
      },
    ],
    guides: [
      {
        label: "Air Conditioning Installation and Maintenance: European Guide",
        href: "/blog/air-conditioning-installation-maintenance-europe",
      },
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
    ],
  },
  "window-ac-units": {
    title: "Window Air Conditioners",
    description:
      "Shop window air conditioners from €{from} — BreezeLine 6,000 to 12,000 BTU units for sash windows. No installer needed, quieter than a portable. Ships worldwide.",
    intro: [
      "Window air conditioners are the simplest fixed cooling you can buy: they slot into a window opening, need no installer, and cost less than a split system. Our BreezeLine window units run from €{from}, from the slim 6,000 BTU model for bedrooms up to 16 m² to the 12,000 BTU inverter for rooms up to 33 m².",
      "Because the compressor sits outside the window, they run quieter indoors than a portable unit — the inverter model is rated at 48 dB. Before you order, measure your window: each product page lists the window widths it fits. We ship worldwide and confirm voltage, plug type and delivery time for your country before you pay.",
    ],
    faqs: [
      {
        question: "What kind of window fits a window air conditioner?",
        answer:
          "Our BreezeLine units fit standard sash (vertical sliding) windows: the 6,000 BTU model fits windows 45–80 cm wide, the 8,000 BTU model 50–95 cm, and the 12,000 BTU inverter 50–110 cm. Measure your window opening before you order, and check the product page for the exact fit range.",
      },
      {
        question: "Is a window unit hard to install?",
        answer:
          "No — most people have one cooling within about twenty minutes. The unit sits in the window opening with expandable side panels and a weather seal; there is no refrigerant work and no drilling. The BreezeLine Slim 6,000 is the lightest at 17 kg.",
      },
      {
        question: "Window unit or portable air conditioner?",
        answer:
          "Window units are usually cheaper to run and quieter indoors than a portable, because the noisy compressor sits outside the window. Portables win if you cannot fit a window unit or want to move cooling between rooms. Both need no installer.",
      },
    ],
    guides: [
      {
        label: "How to Choose the Right Size Air Conditioner for a European Apartment",
        href: "/blog/air-conditioner-size-european-apartment",
      },
      {
        label: "Portable vs Split Air Conditioner: Which Suits Your Home?",
        href: "/blog/portable-vs-split-air-conditioner-europe",
      },
    ],
  },
  "tower-pedestal-fans": {
    title: "Tower & Pedestal Fans",
    description:
      "Shop {count} tower and pedestal fans from €{from} — Rowenta, Dreo, Xiaomi, Cecotec and more. Quiet, oscillating airflow for pennies a day. Ships worldwide.",
    intro: [
      "Sometimes you don't need an air conditioner — you need moving air. Our {count} tower and pedestal fans run from €{from} and cover Rowenta, Dreo, Xiaomi, Cecotec, Trotec, Philips and more, from compact desk-height towers to tall oscillating pedestals.",
      "Tower fans are slim and quiet — several run from 26 dB on night mode — while pedestal fans move more air and adjust in height. A fan typically runs on 40–60 W, a fraction of an air conditioner's electricity, so it is the cheapest way to stay comfortable through a heatwave. We ship worldwide and confirm voltage, plug type and delivery time for your country before you pay.",
    ],
    faqs: [
      {
        question: "Do fans actually cool a room?",
        answer:
          "No — a fan moves air rather than lowering the room's temperature. The moving air cools you by speeding up evaporation from your skin, which is why a fan feels so effective even on a hot day. For the lowest running cost per room, a fan typically uses 40–60 W — a fraction of what an air conditioner uses.",
      },
      {
        question: "Tower fan or pedestal fan?",
        answer:
          "Tower fans are slim, quiet and easy to place against a wall — several of ours run from 26–28 dB on night mode. Pedestal fans move more air and adjust in height, so they suit larger rooms and workshops. Both oscillate to spread air across the room.",
      },
      {
        question: "Are bladeless fans safer?",
        answer:
          "Yes — with no exposed blades, bladeless tower fans like the AeroChill are safer around children and pets, and easier to wipe clean. They also produce a smoother, uninterrupted stream of air.",
      },
    ],
    guides: [
      {
        label: "Best Cooling Systems in Europe: 2026 Buyer's Guide",
        href: "/blog/best-cooling-systems-europe-2026-guide",
      },
      {
        label: "Energy-Efficient Cooling and HVAC: Cut Bills Across Europe",
        href: "/blog/energy-efficient-cooling-hvac-europe",
      },
    ],
  },
  "evaporative-coolers": {
    title: "Evaporative Air Coolers",
    description:
      "Shop {count} evaporative air coolers from €{from} — Trotec, Oasis, Klarstein and more. Eco-friendly cooling that uses far less energy than AC. Ships worldwide.",
    intro: [
      "Evaporative coolers chill the air the natural way — warm air passes through a water-soaked pad and comes out cooler, with no refrigerant and no compressor. Our {count} models run from €{from}, from compact 6-litre desktop coolers to the 60-litre Trotec PAE 81 for rooms up to 80 m².",
      "They use far less electricity than air conditioners and add gentle humidity as they cool, which makes them ideal for dry heat. In humid weather the cooling effect is smaller, so check your climate: if your summers are humid, a portable air conditioner will serve you better. We ship worldwide and confirm voltage, plug type and delivery time for your country before you pay.",
    ],
    faqs: [
      {
        question: "How does an evaporative cooler work?",
        answer:
          "It draws warm air through a water-soaked pad, cooling the air as the water evaporates. There is no refrigerant and no compressor, so it uses far less electricity than an air conditioner — our Oasis models run on 45–120 W.",
      },
      {
        question: "Do evaporative coolers work in humid weather?",
        answer:
          "They work best in dry heat. Evaporative cooling adds moisture to the air as it cools, so in already-humid weather the cooling effect is much smaller. If your summers are humid, a portable air conditioner or dehumidifier will serve you better.",
      },
      {
        question: "How long does the water last?",
        answer:
          "It depends on the tank: the compact Oasis 6L runs up to 8 hours, the 10L Oasis up to 12 hours, and larger models like the Trotec PAE 81 hold 60 litres for big rooms. Top up the tank and, on the hottest days, add the ice packs supplied with most models for an extra boost.",
      },
    ],
    guides: [
      {
        label: "Best Cooling Systems in Europe: 2026 Buyer's Guide",
        href: "/blog/best-cooling-systems-europe-2026-guide",
      },
      {
        label: "Energy-Efficient Cooling and HVAC: Cut Bills Across Europe",
        href: "/blog/energy-efficient-cooling-hvac-europe",
      },
    ],
  },
  "smart-thermostats": {
    title: "Smart Thermostats",
    description:
      "Shop {count} smart thermostats from €{from} — tado°, Netatmo, Bosch, Meross and ClimateSense. App and voice control, lower energy bills. Ships worldwide.",
    intro: [
      "A smart thermostat pays for itself by heating and cooling only when the house needs it — scheduling, geofencing and learning routines cut the waste out of your energy bills. Our {count} smart thermostats run from €{from} and cover tado°, Netatmo, Bosch, Meross, Eve, Homematic, Shelly and our own ClimateSense range, with app control and voice control via Alexa, Google Home or Apple Home.",
      "Before you buy, check compatibility on the product page: most models work with combi and system boilers and with split air conditioners. We ship worldwide and confirm voltage, plug type and delivery time for your country before you pay.",
    ],
    faqs: [
      {
        question: "Will a smart thermostat work with my heating or cooling?",
        answer:
          "Most of our thermostats work with common systems — the ClimateSense models, for example, work with combi and system boilers and with split air conditioners. Check the compatibility line on the product page, or message us with your system type and we will confirm before you buy.",
      },
      {
        question: "Do smart thermostats actually save energy?",
        answer:
          "They cut waste rather than magic: scheduling, geofencing and learning routines mean you heat or cool only when the house is occupied. The ClimateSense Smart Thermostat also sends monthly energy reports so you can see what you saved.",
      },
      {
        question: "Can I control it from my phone?",
        answer:
          "Yes — every smart thermostat we sell has app control over wifi, and most work with Alexa, Google Home or Apple Home for voice control. Check the product page for the exact voice assistants supported.",
      },
    ],
    guides: [
      {
        label: "Energy-Efficient Cooling and HVAC: Cut Bills Across Europe",
        href: "/blog/energy-efficient-cooling-hvac-europe",
      },
      {
        label: "How Much Does It Cost to Run an Air Conditioner in Europe? Electricity Use Explained",
        href: "/blog/air-conditioner-running-costs-europe",
      },
    ],
  },
  dehumidifiers: {
    title: "Dehumidifiers",
    description:
      "Shop {count} dehumidifiers from €{from} — Meaco, De'Longhi, Duux, Comfee and more. Compressor and desiccant models, 8–30 litres a day. Ships worldwide.",
    intro: [
      "Damp air makes a home feel colder, encourages mould on walls and windows, and leaves laundry smelling musty. Our {count} dehumidifiers run from €{from} and cover Meaco, De'Longhi, Duux, Comfee, Trotec and more, in both compressor and desiccant types, extracting from 8 to 30 litres a day.",
      "Compressor models are the efficient choice in warm rooms; desiccant models keep working in cold rooms and garages. Match the extraction rate to your room and your damp problem — and if you are unsure, message us and we will suggest a size. We ship worldwide and confirm voltage, plug type and delivery time for your country before you pay.",
    ],
    faqs: [
      {
        question: "Compressor or desiccant dehumidifier — which do I need?",
        answer:
          "Compressor dehumidifiers are the efficient choice in warm, humid rooms; desiccant models keep working in cold rooms and garages where a compressor struggles. Our range covers both types, from 8 to 30 litres a day — check the product page for the type and extraction rate.",
      },
      {
        question: "What size dehumidifier do I need?",
        answer:
          "Match the extraction rate to the room and the damp problem: a small bedroom with condensation needs far less than a damp basement or a room full of drying laundry. Our models range from 8 to 30 litres a day — if you are unsure, message us with your room size and what you are drying and we will suggest a size.",
      },
      {
        question: "Do dehumidifiers help with mould?",
        answer:
          "Yes — keeping indoor humidity below about 60% stops mould growing on walls and windows. A dehumidifier is the practical fix for condensation and damp smells, though a leaking roof or rising damp needs fixing at the source.",
      },
    ],
    guides: [
      {
        label: "Energy-Efficient Cooling and HVAC: Cut Bills Across Europe",
        href: "/blog/energy-efficient-cooling-hvac-europe",
      },
      {
        label: "Best Cooling Systems in Europe: 2026 Buyer's Guide",
        href: "/blog/best-cooling-systems-europe-2026-guide",
      },
    ],
  },
  "electric-heaters": {
    title: "Electric Heaters",
    description:
      "Shop {count} portable electric fan heaters from €{from} — compact plug-in warmth for desks, bedrooms and small rooms. Ships worldwide.",
    intro: [
      "Portable electric fan heaters give instant, targeted warmth without heating the whole home — ideal at a desk, beside the bed, or in a small room that stays cold. Our range starts from €{from}; every heater is plug-in with no installation.",
      "Place the heater on a flat, stable surface with clear space around it, and never leave it running unattended. We ship worldwide and confirm voltage, plug type and delivery time for your country before you pay.",
    ],
    faqs: [
      {
        question: "Are portable electric fan heaters safe to use?",
        answer:
          "Used as directed, yes: place the heater on a flat, stable surface away from curtains, bedding and furniture, keep the grille unobstructed, and never leave it running unattended or while you sleep.",
      },
      {
        question: "What room size does a mini fan heater suit?",
        answer:
          "Mini fan heaters are for targeted warmth in small rooms — a desk area, bedroom or home office — rather than heating a whole house. Check the product page, and message us if you are unsure which size you need.",
      },
    ],
    guides: [
      {
        label: "Air Conditioner Heating Mode in Winter: How It Works in Europe",
        href: "/blog/air-conditioner-heating-mode-winter-europe",
      },
    ],
  },
};

/** Fill the {count} and {from} tokens in a template string. */
function fill(
  template: string,
  count: number,
  fromPrice: number | null,
): string {
  return template
    .replace("{count}", String(count))
    .replace("{from}", fromPrice === null ? "" : String(fromPrice));
}

function categoryStats(slug: CategorySlug) {
  const products = getProductsByCategory(slug);
  const prices = products.map((p) => p.price);
  return {
    count: products.length,
    fromPrice: prices.length > 0 ? Math.min(...prices) : null,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug as CategorySlug);
  const content = categoryContent[slug as CategorySlug];

  if (!category || !content) {
    return { title: "Category not found" };
  }

  const { count, fromPrice } = categoryStats(slug as CategorySlug);
  const description = fill(content.description, count, fromPrice);
  const url = `/shop/${category.slug}`;

  return {
    title: content.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${content.title} | ${site.name}`,
      description,
      url,
      images: [{ url: category.image, alt: `${category.name} category` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${content.title} | ${site.name}`,
      description,
      images: [category.image],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug as CategorySlug);
  const content = categoryContent[slug as CategorySlug];

  if (!category || !content) {
    notFound();
  }

  // Newest first, matching the shop page's default sort.
  const products = getProductsByCategory(slug as CategorySlug).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  const { count, fromPrice } = categoryStats(slug as CategorySlug);
  const url = `/shop/${category.slug}`;
  const otherCategories = categories.filter((c) => c.slug !== category.slug);

  const structuredData: Record<string, unknown>[] = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Shop", path: "/shop" },
      { name: category.name, path: url },
    ]),
    faqSchema(content.faqs),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={structuredData} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-brand-600">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/shop" className="hover:text-brand-600">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink" aria-current="page">
            {category.name}
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {category.name}
        </h1>
        {content.intro.map((paragraph, i) => (
          <p key={i} className="mt-3 max-w-2xl text-muted">
            {fill(paragraph, count, fromPrice)}
          </p>
        ))}
      </header>

      {/* Result count */}
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        Showing {products.length} product{products.length === 1 ? "" : "s"}
        {fromPrice !== null && ` from €${fromPrice}`}
      </p>

      {/* Grid */}
      {products.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center text-muted">
          <p>No products found in this category.</p>
          <p className="mt-2 text-sm">
            Message us on WhatsApp and we will find the right unit for you.
          </p>
        </div>
      )}

      {/* FAQs */}
      <section className="mt-16" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl font-bold text-ink">
          Frequently asked questions
        </h2>
        <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface">
          {content.faqs.map((faq) => (
            <details key={faq.question} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                {faq.question}
                <span className="text-brand-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-7 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Guides */}
      <section
        className="mt-16 rounded-2xl border border-line bg-surface p-6"
        aria-labelledby="guides-heading"
      >
        <h2 id="guides-heading" className="text-lg font-bold text-ink">
          Guides for this category
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {content.guides.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="inline-flex items-center gap-1.5 font-medium text-brand-600 hover:text-brand-700"
              >
                <ArrowRightIcon className="h-4 w-4" />
                {guide.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Other categories */}
      <section className="mt-16" aria-labelledby="other-categories-heading">
        <h2
          id="other-categories-heading"
          className="text-lg font-bold text-ink"
        >
          Shop other categories
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {otherCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/shop/${c.slug}`}
              className="rounded-full bg-surface-3 px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-brand-50"
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
