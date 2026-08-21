import { GameGrid } from "@/components/game/game-grid";
import { Pagination } from "@/components/layout/pagination";
import { getGames, getReviewsByGame } from "@/lib/api/client";

export const revalidate = 60;

const PAGE_SIZE = 4;

interface HomePageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { page } = await searchParams;
  const games = await getGames();

  const totalPages = Math.max(1, Math.ceil(games.length / PAGE_SIZE));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number(page) || 1),
  );
  const visibleGames = games.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const reviewsLists = await Promise.all(
    visibleGames.map((game) => getReviewsByGame(game.id)),
  );
  const reviewsByGame = Object.fromEntries(
    visibleGames.map((game, index) => [game.id, reviewsLists[index] ?? []]),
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
          Browse the library, rate what you have played, and see what the
          community thinks.
        </p>
      </section>

      <section aria-label="Game catalog">
        <GameGrid games={visibleGames} reviewsByGame={reviewsByGame} />
      </section>

      <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/" />
    </div>
  );
}
