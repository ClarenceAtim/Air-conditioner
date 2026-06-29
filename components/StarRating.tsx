import { StarIcon } from "@/components/icons";

interface StarRatingProps {
  rating: number;
  reviews?: number;
  className?: string;
}

/** Accessible 5-star rating display with optional review count. */
export default function StarRating({
  rating,
  reviews,
  className,
}: StarRatingProps) {
  const rounded = Math.round(rating);
  return (
    <div className={`flex items-center gap-1.5 ${className ?? ""}`}>
      <div
        className="flex"
        role="img"
        aria-label={`Rated ${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon
            key={i}
            className={`h-4 w-4 ${
              i < rounded ? "text-amber-400" : "text-slate-300"
            }`}
          />
        ))}
      </div>
      {reviews !== undefined && (
        <span className="text-xs text-muted">({reviews})</span>
      )}
    </div>
  );
}
