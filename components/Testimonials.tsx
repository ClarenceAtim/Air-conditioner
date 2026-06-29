import { testimonials } from "@/data/content";
import StarRating from "@/components/StarRating";
import Reveal from "@/components/Reveal";

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="testimonials-heading"
          className="text-3xl font-bold tracking-tight text-ink"
        >
          Loved by customers across Europe
        </h2>
        <p className="mt-3 text-muted">
          Over 10,000 homes kept cool — here&apos;s what a few of them say.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
              <StarRating rating={t.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-6 text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 border-t border-line pt-4">
                <p className="font-semibold text-ink">{t.name}</p>
                <p className="text-sm text-muted">{t.location}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
