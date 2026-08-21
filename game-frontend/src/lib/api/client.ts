import type { Game, Review, ReviewInput } from "@/types";
import {
  mockCreateReview,
  mockGetGameById,
  mockGetGames,
  mockGetReviewsByGame,
} from "./mock-data";

function apiBaseUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_API_URL;
}

function apiUrl(path: string): string {
  return `${apiBaseUrl()}${path}`;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(apiUrl(path), {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${path}`);
  }
  return response.json() as Promise<T>;
}

export async function getGames(): Promise<Game[]> {
  if (!apiBaseUrl()) return mockGetGames();
  return request<Game[]>("/games");
}

export async function getGameById(id: string): Promise<Game | null> {
  if (!apiBaseUrl()) return mockGetGameById(id);
  try {
    return await request<Game>(`/games/${id}`);
  } catch {
    return null;
  }
}

export async function getReviewsByGame(gameId: string): Promise<Review[]> {
  if (!apiBaseUrl()) return mockGetReviewsByGame(gameId);
  return request<Review[]>(`/games/${gameId}/reviews`);
}

export async function createReview(
  gameId: string,
  input: ReviewInput,
): Promise<Review> {
  if (!apiBaseUrl()) return mockCreateReview(gameId, input);
  return request<Review>(`/games/${gameId}/reviews`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}
