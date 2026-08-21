import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { GameGrid } from "./game-grid";
import type { Game, Review } from "@/types";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
  }: {
    src: string;
    alt: string;
  }) => <img src={src} alt={alt} />,
}));

vi.mock("next/navigation", () => ({
  notFound: vi.fn(),
}));

const games: Game[] = [
  {
    id: "hades",
    title: "Hades",
    platform: "PC / Switch",
    genre: "Roguelike",
    imageUrl: "https://example.com/hades.jpg",
  },
  {
    id: "portal-2",
    title: "Portal 2",
    genre: "Puzzle",
  },
];

const reviewsByGame: Record<string, Review[]> = {
  hades: [
    {
      id: "rev-1",
      gameId: "hades",
      reviewerName: "Rizky",
      rating: 5,
      text: "The rare roguelike where dying is fun.",
      createdAt: "2026-08-01T12:20:00.000Z",
    },
    {
      id: "rev-2",
      gameId: "hades",
      reviewerName: "Tina",
      rating: 4,
      text: "Fantastic art, music, and voice acting.",
      createdAt: "2026-08-10T16:40:00.000Z",
    },
  ],
};

describe("GameGrid", () => {
  it("renders one card per game with title and link", () => {
    render(<GameGrid games={games} reviewsByGame={reviewsByGame} />);

    expect(screen.getByText("Hades")).toBeInTheDocument();
    expect(screen.getByText("Portal 2")).toBeInTheDocument();
    expect(screen.getByLabelText("View details and reviews for Hades")).toHaveAttribute(
      "href",
      "/games/hades",
    );
  });

  it("shows the average rating and review count", () => {
    render(<GameGrid games={games} reviewsByGame={reviewsByGame} />);

    expect(screen.getByText("4.5")).toBeInTheDocument();
    expect(screen.getByText("(2 reviews)")).toBeInTheDocument();
  });

  it("falls back to zero reviews for games without any", () => {
    render(<GameGrid games={games} reviewsByGame={reviewsByGame} />);

    expect(screen.getByText("(0 reviews)")).toBeInTheDocument();
  });

  it("renders a letter placeholder when no image exists", () => {
    render(<GameGrid games={games} reviewsByGame={reviewsByGame} />);

    expect(screen.getByText("P")).toBeInTheDocument();
  });
});
