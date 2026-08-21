import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { formatReviewDate, initialsOf } from "@/lib/ratings";
import { cn } from "@/lib/utils";
import { StarRating } from "./star-rating";
import type { Review } from "@/types";

interface ReviewCardProps {
  review: Review;
  className?: string;
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  return (
    <Card className={cn("glass gap-2 py-4", className)}>
      <CardContent className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <Avatar className="size-9 ring-1 ring-primary/30">
            <AvatarFallback className="bg-primary/20 text-xs font-semibold text-primary">
              {initialsOf(review.reviewerName)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">
              {review.reviewerName}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatReviewDate(review.createdAt)}
            </p>
          </div>
          <StarRating value={review.rating} size="sm" />
        </div>

        <p className="text-sm leading-relaxed text-foreground/90">
          {review.text}
        </p>
      </CardContent>
    </Card>
  );
}
