import { afterEach, describe, expect, it, vi } from "vitest";

import { getGames, getGameById, createReview } from "./client";

const originalApiUrl = process.env.NEXT_PUBLIC_API_URL;

afterEach(() => {
  if (originalApiUrl === undefined) {
    delete process.env.NEXT_PUBLIC_API_URL;
  } else {
    process.env.NEXT_PUBLIC_API_URL = originalApiUrl;
  }
  vi.unstubAllGlobals();
});

describe("getGames", () => {
  it("falls back to the mock repository when no API URL is set", async () => {
    delete process.env.NEXT_PUBLIC_API_URL;
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    const games = await getGames();

    expect(games).toHaveLength(10);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("fetches from the REST API when the URL is configured", async () => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:3001/api";
    const apiGames = [{ id: "elden-ring", title: "Elden Ring" }];
    const fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(apiGames),
    });
    vi.stubGlobal("fetch", fetchSpy);

    const games = await getGames();

    expect(games).toEqual(apiGames);
    expect(fetchSpy).toHaveBeenCalledWith(
      "http://localhost:3001/api/games",
      expect.objectContaining({ headers: { "Content-Type": "application/json" } }),
    );
  });
});

describe("getGameById", () => {
  it("returns null instead of throwing when the API fails", async () => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:3001/api";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 404 }),
    );

    const game = await getGameById("missing-game");

    expect(game).toBeNull();
  });
});

describe("createReview", () => {
  it("posts the review payload to the reviews endpoint", async () => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:3001/api";
    const created = { id: "rev-99", gameId: "hades", rating: 5 };
    const fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(created),
    });
    vi.stubGlobal("fetch", fetchSpy);

    const result = await createReview("hades", {
      reviewerName: "Tester",
      rating: 5,
      text: "Posted through the mocked fetch transport.",
    });

    expect(result).toEqual(created);
    expect(fetchSpy).toHaveBeenCalledWith(
      "http://localhost:3001/api/games/hades/reviews",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
