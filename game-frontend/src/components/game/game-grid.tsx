import { GameCard } from "./game-card";
import type { Game, Review } from "@/types";

interface GameGridProps {
  games: Game[];
  reviewsByGame: Record<string, Review[]>;
}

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
