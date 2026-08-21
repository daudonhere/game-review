import { GameGrid } from "@/components/game/game-grid";
import { getGames, getReviewsByGame } from "@/lib/api/client";

// Incremental Static Regeneration: refresh at most once per minute.
export const revalidate = 60;

export default async function HomePage() {
  const games = await getGames();
  const reviewsLists = await Promise.all(
    games.map((game) => getReviewsByGame(game.id)),
  );
  const reviewsByGame = Object.fromEntries(
    games.map((game, index) => [game.id, reviewsLists[index] ?? []]),
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <section className="mb-8 max-w-2xl sm:mb-10">
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Discover &amp; review{" "}
          <span className="bg-gradient-to-r from-primary to-fuchsia-400 bg-clip-text text-transparent">
            great games
          </span>
        </h1>
        <p className="mt-2 text-muted-foreground sm:text-lg">
          Browse the library, rate what you&apos;ve played, and see what the
          community thinks.
        </p>
      </section>

      <section aria-label="Game catalog">
        <GameGrid games={games} reviewsByGame={reviewsByGame} />
      </section>
    </div>
  );
}
