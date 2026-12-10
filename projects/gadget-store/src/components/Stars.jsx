import { Star } from "lucide-react";

export default function Stars({ rating, reviews }) {
  return (
    <span className="stars" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={13} className={n <= Math.round(rating) ? "on" : ""} />
      ))}
      <span className="muted">
        {rating} {reviews ? `(${reviews})` : ""}
      </span>
    </span>
  );
}
