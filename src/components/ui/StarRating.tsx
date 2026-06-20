import { FaStar } from "react-icons/fa";

interface StarRatingProps {
  rating: number;
  size?: number;
}

export default function StarRating({ rating, size = 14 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar
          key={i}
          size={size}
          className={i < Math.round(rating) ? "text-gold" : "text-glass-border"}
        />
      ))}
    </div>
  );
}
