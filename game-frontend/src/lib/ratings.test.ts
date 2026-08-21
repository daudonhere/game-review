import { describe, expect, it } from "vitest";

import { averageRating, formatReviewDate, initialsOf } from "./ratings";
import type { Review } from "@/types";

const makeReview = (rating: number): Review => ({
  id: `rev-${rating}`,
  gameId: "hades",
  reviewerName: "Tester",
  rating,
  text: "A review used for rating math checks.",
  createdAt: "2026-08-01T12:00:00.000Z",
});

describe("averageRating", () => {
  it("returns zero for an empty list", () => {
    expect(averageRating([])).toBe(0);
  });

  it("returns the single value for one review", () => {
    expect(averageRating([makeReview(4)])).toBe(4);
  });

  it("averages multiple reviews", () => {
    const reviews = [makeReview(3), makeReview(4), makeReview(5)];
    expect(averageRating(reviews)).toBe(4);
  });

  it("produces fractional averages", () => {
    const reviews = [makeReview(4), makeReview(5)];
    expect(averageRating(reviews)).toBe(4.5);
  });
});

describe("formatReviewDate", () => {
  it("formats an ISO date as a readable string", () => {
    expect(formatReviewDate("2026-08-01T12:00:00.000Z")).toBe(
      "Aug 1, 2026",
    );
  });
});

describe("initialsOf", () => {
  it("takes the first letter of a single word name", () => {
    expect(initialsOf("Daud")).toBe("D");
  });

  it("takes up to two words", () => {
    expect(initialsOf("George R. R. Martin")).toBe("GR");
  });

  it("uppercases lowercase input", () => {
    expect(initialsOf("daud smith")).toBe("DS");
  });

  it("handles extra whitespace", () => {
    expect(initialsOf("  maya   putri ")).toBe("MP");
  });
});
