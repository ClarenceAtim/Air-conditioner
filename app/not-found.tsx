import Link from "next/link";
import { SnowflakeIcon, ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-accent text-white">
        <SnowflakeIcon className="h-10 w-10" />
      </span>

      <p className="mt-8 text-6xl font-extrabold tracking-tight text-brand-600">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
        This page has gone cold
      </h1>
      <p className="mt-3 text-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved. Let&apos;s get you back to something cool.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Back to home
        </Link>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-surface-3"
        >
          Browse the shop
          <ArrowRightIcon className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}
