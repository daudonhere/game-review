import { GameCard } from "./game-card";
import type { Game, Review } from "@/types";

interface GameGridProps {
  games: Game[];
  reviewsByGame: Record<string, Review[]>;
}

/**
 * Responsive game grid: 1 column on mobile, 2 on small tablets,
 * 3 on large tablets/laptops, 4 on wide desktops.
 */
export function GameGrid({ games, reviewsByGame }: GameGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          reviews={reviewsByGame[game.id] ?? []}
        />
      ))}
    </div>
  );
}
