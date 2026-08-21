import { describe, expect, it } from "vitest";

import { RATING_MAX, validateReviewInput } from "./validation";

describe("validateReviewInput", () => {
  const validInput = {
    reviewerName: "Daud",
    rating: 4,
    text: "A great game with memorable moments.",
  };

  it("accepts a fully valid review", () => {
    const result = validateReviewInput(validInput);
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.data).toEqual(validInput);
    }
  });

  it("trims whitespace from name and text", () => {
    const result = validateReviewInput({
      ...validInput,
      reviewerName: "  Daud  ",
      text: "  A great game with memorable moments.  ",
    });
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.data.reviewerName).toBe("Daud");
      expect(result.data.text).toBe("A great game with memorable moments.");
    }
  });

  it("rejects a missing name", () => {
    const result = validateReviewInput({ ...validInput, reviewerName: "   " });
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.reviewerName).toBeDefined();
    }
  });

  it.each([0, -1, 6, 3.5, Number.NaN])(
    "rejects rating %s outside the 1 to %i range",
    (rating) => {
      const result = validateReviewInput({ ...validInput, rating });
      expect(result.valid).toBe(false);
      if (!result.valid) {
        expect(result.errors.rating).toBeDefined();
      }
    },
  );

  it(`accepts boundary ratings 1 and ${RATING_MAX}`, () => {
    expect(validateReviewInput({ ...validInput, rating: 1 }).valid).toBe(true);
    expect(
      validateReviewInput({ ...validInput, rating: RATING_MAX }).valid,
    ).toBe(true);
  });

  it("rejects text shorter than ten characters", () => {
    const result = validateReviewInput({ ...validInput, text: "too short" });
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.text).toBeDefined();
    }
  });

  it("rejects empty text", () => {
    const result = validateReviewInput({ ...validInput, text: "" });
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.text).toBeDefined();
    }
  });

  it("collects multiple errors at once", () => {
    const result = validateReviewInput({
      reviewerName: "",
      rating: 9,
      text: "nope",
    });
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(Object.keys(result.errors)).toHaveLength(3);
    }
  });
});
