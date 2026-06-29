import type { Metadata } from "next";
import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import { site } from "@/lib/site";
import { team } from "@/data/content";
import TrustBadges from "@/components/TrustBadges";
import Reveal from "@/components/Reveal";
import { ArrowRightIcon, SnowflakeIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn the story behind ${site.name} — our mission to make premium, energy-efficient cooling affordable and accessible across Europe.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us | ${site.name}`,
    description: `The story and mission behind ${site.name}, Europe's cooling specialists.`,
    url: "/about",
  },
};

const stats = [
  { value: "10,000+", label: "Homes kept cool" },
  { value: "5", label: "Countries served" },
  { value: "4.7★", label: "Average rating" },
  { value: "24h", label: "Support response" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-surface-2">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-700">
            <SnowflakeIcon className="h-4 w-4" />
            Our story
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Keeping Europe comfortable, one home at a time
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            {site.name} was born from a simple belief: staying cool in summer
            shouldn&apos;t cost the earth — financially or environmentally. We
            bring together the best cooling technology and genuinely helpful
            service for homes across the UK and Europe.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-line bg-surface p-6 text-center"
            >
              <dt className="text-3xl font-extrabold text-brand-600">
                {s.value}
              </dt>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
              <SmartImage
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80"
                alt="Comfortable, bright modern living room kept cool in summer"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-ink">
              Our mission
            </h2>
            <p className="mt-4 leading-7 text-muted">
              We&apos;re here to make premium cooling accessible. That means
              curating products we&apos;d happily put in our own homes, pricing
              them fairly, and standing behind them with real warranties and
              real people.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Energy-efficient products that keep running costs low",
                "Free EU shipping and a 2-year warranty as standard",
                "Honest advice — we'll help you pick the right size, not the priciest",
                "Personal service with replies within 24 hours",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-ink">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    ✓
                  </span>
                  <span className="text-muted">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink">
              Meet the team
            </h2>
            <p className="mt-2 text-muted">
              A small, dedicated crew obsessed with keeping you comfortable.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08}>
                <figure className="text-center">
                  <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-full border-4 border-surface shadow-lg">
                    <SmartImage
                      src={member.image}
                      alt={`Portrait of ${member.name}, ${member.role}`}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <p className="text-lg font-semibold text-ink">
                      {member.name}
                    </p>
                    <p className="text-sm font-medium text-brand-600">
                      {member.role}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {member.bio}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TrustBadges />

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-ink px-8 py-12 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Ready to beat the heat?
            </h2>
            <p className="mt-2 text-slate-300">
              Explore our full range of cooling systems with free EU shipping.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Shop now
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
