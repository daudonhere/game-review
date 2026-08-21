import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  /** Rating value, may be fractional for display (e.g. 4.5). */
  value: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-6",
} as const;

/**
 * Read-only star rating display with fractional fill support.
 * Rendered as five gray stars with a clipped golden overlay.
 */
export function StarRating({ value, size = "md", className }: StarRatingProps) {
  const clamped = Math.min(5, Math.max(0, value));
  const fillPercent = (clamped / 5) * 100;

  return (
    <div
      role="img"
      aria-label={`Rated ${clamped.toFixed(1)} out of 5 stars`}
      className={cn("relative inline-flex", className)}
    >
      <div className="flex gap-0.5 text-muted-foreground/40">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className={SIZE_CLASSES[size]} aria-hidden />
        ))}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 flex gap-0.5 overflow-hidden text-yellow-400"
        style={{ width: `${fillPercent}%` }}
      >
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={cn(SIZE_CLASSES[size], "shrink-0 fill-current")}
          />
        ))}
      </div>
    </div>
  );
}
