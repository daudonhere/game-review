import { MessageSquareOff } from "lucide-react";
import { ReviewCard } from "./review-card";
import type { Review } from "@/types";

interface ReviewListProps {
  reviews: Review[];
}

export function ReviewList({ reviews }: ReviewListProps) {
  if (reviews.length === 0) {
    return (
      <div className="glass flex flex-col items-center gap-2 rounded-xl px-6 py-10 text-center">
        <MessageSquareOff className="size-8 text-muted-foreground" aria-hidden />
        <p className="font-medium">No reviews yet</p>
        <p className="text-sm text-muted-foreground">
          Be the first to share your opinion about this game.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3 sm:gap-4">
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  );
}
