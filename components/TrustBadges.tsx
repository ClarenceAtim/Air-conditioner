import { TruckIcon, ShieldIcon, RefreshIcon, LockIcon } from "@/components/icons";

const badges = [
  {
    icon: TruckIcon,
    title: "Free EU Shipping",
    text: "On every order across Europe",
  },
  {
    icon: ShieldIcon,
    title: "2-Year Warranty",
    text: "Standard on all cooling systems",
  },
  {
    icon: RefreshIcon,
    title: "30-Day Returns",
    text: "Hassle-free, no-quibble policy",
  },
  {
    icon: LockIcon,
    title: "Secure Payment",
    text: "Confirmed by email, paid safely",
  },
];

export default function TrustBadges() {
  return (
    <section aria-label="Why shop with us" className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {badges.map((b) => (
          <div
            key={b.title}
            className="flex flex-col items-center gap-2 bg-surface px-4 py-8 text-center sm:flex-row sm:gap-4 sm:text-left"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <b.icon className="h-6 w-6" />
            </span>
            <div>
              <p className="font-semibold text-ink">{b.title}</p>
              <p className="text-sm text-muted">{b.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
