import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { averageRating } from "@/lib/ratings";
import type { Game, Review } from "@/types";

interface GameCardProps {
  game: Game;
  reviews: Review[];
}

export function GameCard({ game, reviews }: GameCardProps) {
  const average = averageRating(reviews);

  return (
    <Link
      href={`/games/${game.id}`}
      className="group block rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      aria-label={`View details and reviews for ${game.title}`}
    >
      <Card className="glass h-full gap-3 py-3 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/20">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          {game.imageUrl ? (
            <Image
              src={game.imageUrl}
              alt={`${game.title} cover art`}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div
              aria-hidden
              className="flex h-full items-center justify-center bg-gradient-to-br from-primary/30 to-accent text-3xl font-bold"
            >
              {game.title.charAt(0)}
            </div>
          )}
        </div>

        <CardContent className="flex flex-1 flex-col gap-2">
          <h3 className="font-heading line-clamp-2 leading-snug font-semibold group-hover:text-primary">
            {game.title}
          </h3>

          <div className="flex flex-wrap items-center gap-1.5">
            {game.genre ? (
              <Badge variant="secondary" className="text-[11px]">
                {game.genre}
              </Badge>
            ) : null}
            {game.platform ? (
              <Badge variant="outline" className="text-[11px]">
                {game.platform}
              </Badge>
            ) : null}
          </div>

          <div className="mt-auto flex items-center gap-1.5 pt-1 text-sm">
            <Star
              className="size-4 fill-yellow-400 text-yellow-400"
              aria-hidden
            />
            <span className="font-semibold">{average.toFixed(1)}</span>
            <span className="text-muted-foreground">
              ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
