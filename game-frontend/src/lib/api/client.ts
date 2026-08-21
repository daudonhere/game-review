import type { Game, Review, ReviewInput } from "@/types";
import {
  mockCreateReview,
  mockGetGameById,
  mockGetGames,
  mockGetReviewsByGame,
} from "./mock-data";

/**
 * REST client for the game-review backend.
 *
 * When NEXT_PUBLIC_API_URL is configured, requests go to the NestJS API.
 * Otherwise the app falls back to the in-memory mock repository so the
 * frontend runs standalone. This keeps a single call-site per endpoint,
 * so switching to the real backend requires no component changes.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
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
  if (!API_BASE_URL) return mockGetGames();
  return request<Game[]>("/games");
}

export async function getGameById(id: string): Promise<Game | null> {
  if (!API_BASE_URL) return mockGetGameById(id);
  try {
    return await request<Game>(`/games/${id}`);
  } catch {
    return null;
  }
}

export async function getReviewsByGame(gameId: string): Promise<Review[]> {
  if (!API_BASE_URL) return mockGetReviewsByGame(gameId);
  return request<Review[]>(`/games/${gameId}/reviews`);
}

export async function createReview(
  gameId: string,
  input: ReviewInput,
): Promise<Review> {
  if (!API_BASE_URL) return mockCreateReview(gameId, input);
  return request<Review>(`/games/${gameId}/reviews`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}
