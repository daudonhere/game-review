import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ReviewForm } from "@/components/review/review-form";
import { ReviewList } from "@/components/review/review-list";
import { StarRating } from "@/components/review/star-rating";
import { submitReview } from "./actions";
import { getGameById, getGames, getReviewsByGame } from "@/lib/api/client";
import { averageRating } from "@/lib/ratings";

// Incremental Static Regeneration: refresh at most once per minute.
export const revalidate = 60;

export async function generateStaticParams() {
  const games = await getGames();
  return games.map((game) => ({ id: game.id }));
}

export async function generateMetadata({ params }: PageProps<"/games/[id]">) {
  const { id } = await params;
  const game = await getGameById(id);
  return { title: game ? game.title : "Game not found" };
}

export default async function GameDetailPage({
  params,
}: PageProps<"/games/[id]">) {
  const { id } = await params;
  const [game, reviews] = await Promise.all([
    getGameById(id),
    getReviewsByGame(id),
  ]);

  if (!game) notFound();

  const average = averageRating(reviews);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to all games
      </Link>

      <section className="glass overflow-hidden rounded-xl">
        <div className="flex flex-col gap-5 p-4 sm:flex-row sm:p-6">
          <div className="relative mx-auto aspect-[3/4] w-40 shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-white/10 sm:mx-0 sm:w-48">
            {game.imageUrl ? (
              <Image
                src={game.imageUrl}
                alt={`${game.title} cover art`}
                fill
                sizes="(min-width: 640px) 192px, 160px"
                className="object-cover"
                priority
              />
            ) : (
              <div
                aria-hidden
                className="flex h-full items-center justify-center bg-gradient-to-br from-primary/30 to-accent text-4xl font-bold"
              >
                {game.title.charAt(0)}
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 text-center sm:text-left">
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {game.title}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
              {game.genre ? <Badge>{game.genre}</Badge> : null}
              {game.platform ? (
                <Badge variant="secondary">{game.platform}</Badge>
              ) : null}
            </div>

            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <StarRating value={average} />
              <span className="text-sm font-semibold">
                {average.toFixed(1)}
              </span>
              <span className="text-sm text-muted-foreground">
                · {reviews.length}{" "}
                {reviews.length === 1 ? "review" : "reviews"}
              </span>
            </div>

            {game.description ? (
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {game.description}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-label="Write a review" className="mt-8">
        <ReviewForm gameId={game.id} onSubmit={submitReview} />
      </section>

      <section aria-label="User reviews" className="mt-8">
        <h2 className="font-heading mb-4 text-xl font-semibold sm:text-2xl">
          Community reviews
        </h2>
        <ReviewList reviews={reviews} />
      </section>
    </div>
  );
}
