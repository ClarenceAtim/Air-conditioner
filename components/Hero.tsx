"use client";

import Link from "next/link";
import SmartImage from "@/components/SmartImage";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import {
  ArrowRightIcon,
  TruckIcon,
  ShieldIcon,
  SnowflakeIcon,
} from "@/components/icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-surface-2">
      {/* Decorative blurred blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-brand-300/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-700">
            <SnowflakeIcon className="h-4 w-4" />
            Air conditioners &amp; heat pumps
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Cool in Summer.{" "}
            <span className="bg-gradient-to-r from-brand-600 to-cyan-accent bg-clip-text text-transparent">
              Warm in Winter.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
            {site.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/20 transition-colors hover:bg-brand-700"
            >
              Shop All Products
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-surface-3"
            >
              Our Story
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <TruckIcon className="h-5 w-5 text-brand-600" /> Ships worldwide
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldIcon className="h-5 w-5 text-brand-600" /> Daikin,
              Mitsubishi, Toshiba &amp; more
            </span>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-slate-300/50 sm:aspect-square">
            <SmartImage
              src="/products/_hero.jpg"
              alt="Modern air conditioning unit cooling a bright living room"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-line bg-white/95 p-4 shadow-lg backdrop-blur">
            <p className="text-2xl font-extrabold text-ink">Worldwide</p>
            <p className="text-sm text-muted">delivery to your country</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}