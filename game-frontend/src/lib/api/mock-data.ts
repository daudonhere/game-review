import type { Game, Review, ReviewInput } from "@/types";

/**
 * In-memory seed repository used until the NestJS backend is available.
 * Mirrors the future REST contract so the swap is a drop-in replacement.
 */

const GAMES: Game[] = [
  {
    id: "elden-ring",
    title: "Elden Ring",
    platform: "PC / PlayStation / Xbox",
    genre: "Action RPG",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg",
    description:
      "An open-world action RPG set in the Lands Between, crafted by FromSoftware with world-building by George R. R. Martin.",
  },
  {
    id: "breath-of-the-wild",
    title: "The Legend of Zelda: Breath of the Wild",
    platform: "Nintendo Switch / Wii U",
    genre: "Action Adventure",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg",
    description:
      "Link awakens from a hundred-year slumber to explore Hyrule and defeat Calamity Ganon in an open-ended adventure.",
  },
  {
    id: "god-of-war",
    title: "God of War",
    platform: "PlayStation / PC",
    genre: "Action Adventure",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg",
    description:
      "Kratos and his son Atreus journey through the Norse realms, blending brutal combat with a deeply personal story.",
  },
  {
    id: "hades",
    title: "Hades",
    platform: "PC / Nintendo Switch / PlayStation / Xbox",
    genre: "Roguelike",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/c/cc/Hades_cover_art.jpg",
    description:
      "Defy the god of the dead in a rogue-like dungeon crawler where you escape the Underworld again and again.",
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    platform: "PC / Mobile / Consoles",
    genre: "Farming Sim",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/f/fd/Logo_of_Stardew_Valley.png",
    description:
      "Inherit your grandfather's old farm plot and build a new life in the cozy valley of Pelican Town.",
  },
  {
    id: "hollow-knight",
    title: "Hollow Knight",
    platform: "PC / Nintendo Switch / PlayStation / Xbox",
    genre: "Metroidvania",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/d/de/Hollow_Knight_2026_cover_art.jpg",
    description:
      "Explore a vast ruined kingdom of insects and heroes in this beautifully hand-drawn action adventure.",
  },
];

const REVIEWS: Review[] = [
  {
    id: "rev-1",
    gameId: "elden-ring",
    reviewerName: "Aldi",
    rating: 5,
    text: "Masterpiece. The sense of discovery is unmatched — every cave, tower, and dungeon hides something worth finding.",
    createdAt: "2026-07-02T10:15:00.000Z",
  },
  {
    id: "rev-2",
    gameId: "elden-ring",
    reviewerName: "Sarah",
    rating: 4,
    text: "Incredible world and combat, though some late-game boss difficulty spikes feel unfair. Still easily one of the best RPGs ever.",
    createdAt: "2026-07-18T14:30:00.000Z",
  },
  {
    id: "rev-3",
    gameId: "breath-of-the-wild",
    reviewerName: "Bagas",
    rating: 5,
    text: "Redefined what open worlds can be. I climbed a mountain just to see the sunset and got ambushed by dragons. 10/10.",
    createdAt: "2026-06-21T08:45:00.000Z",
  },
  {
    id: "rev-4",
    gameId: "god-of-war",
    reviewerName: "Maya",
    rating: 5,
    text: "The one-shot camera and father-son story hit hard. Combat feels weighty and every realm is gorgeous.",
    createdAt: "2026-07-25T19:05:00.000Z",
  },
  {
    id: "rev-5",
    gameId: "hades",
    reviewerName: "Rizky",
    rating: 5,
    text: "The rare roguelike where dying is fun. Story progression between runs keeps you hooked for 'one more attempt'.",
    createdAt: "2026-08-01T12:20:00.000Z",
  },
  {
    id: "rev-6",
    gameId: "hades",
    reviewerName: "Tina",
    rating: 4,
    text: "Fantastic art, music, and voice acting. Combat gets slightly repetitive after dozens of runs, but the build variety makes up for it.",
    createdAt: "2026-08-10T16:40:00.000Z",
  },
  {
    id: "rev-7",
    gameId: "stardew-valley",
    reviewerName: "Dewi",
    rating: 5,
    text: "The coziest game ever made. I came for farming and stayed for the villagers, fishing, and the mines.",
    createdAt: "2026-07-11T09:10:00.000Z",
  },
  {
    id: "rev-8",
    gameId: "hollow-knight",
    reviewerName: "Fajar",
    rating: 5,
    text: "Hand-drawn beauty with brutal but fair difficulty. The map design is a masterclass in interconnectivity.",
    createdAt: "2026-08-05T21:55:00.000Z",
  },
];

/** Simulated latency so loading states behave like the real API. */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockGetGames(): Promise<Game[]> {
  await delay(50);
  return [...GAMES];
}

export async function mockGetGameById(id: string): Promise<Game | null> {
  await delay(50);
  return GAMES.find((game) => game.id === id) ?? null;
}

export async function mockGetReviewsByGame(gameId: string): Promise<Review[]> {
  await delay(50);
  return REVIEWS.filter((review) => review.gameId === gameId);
}

export async function mockCreateReview(
  gameId: string,
  input: ReviewInput,
): Promise<Review> {
  await delay(100);
  const review: Review = {
    id: `rev-${Date.now()}`,
    gameId,
    ...input,
    createdAt: new Date().toISOString(),
  };
  REVIEWS.push(review);
  return review;
}
