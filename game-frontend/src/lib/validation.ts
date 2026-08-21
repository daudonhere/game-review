import type { ReviewInput } from "@/types";

export const RATING_MIN = 1;
export const RATING_MAX = 5;

const NAME_MAX_LENGTH = 60;
const TEXT_MIN_LENGTH = 10;
const TEXT_MAX_LENGTH = 2000;

export type ReviewValidationResult =
  | { valid: true; data: ReviewInput }
  | { valid: false; errors: Partial<Record<keyof ReviewInput, string>> };

/**
 * Single source of truth for review validation, shared by the server action
 * and (later) mirrored by the backend so both sides enforce the same rules.
 */
export function validateReviewInput(
  raw: Pick<ReviewInput, "reviewerName" | "rating" | "text">,
): ReviewValidationResult {
  const reviewerName = raw.reviewerName?.trim() ?? "";
  const text = raw.text?.trim() ?? "";
  const rating = Number(raw.rating);
  const errors: Partial<Record<keyof ReviewInput, string>> = {};

  if (!reviewerName) {
    errors.reviewerName = "Your name is required.";
  } else if (reviewerName.length > NAME_MAX_LENGTH) {
    errors.reviewerName = `Name must be at most ${NAME_MAX_LENGTH} characters.`;
  }

  if (!Number.isInteger(rating) || rating < RATING_MIN || rating > RATING_MAX) {
    errors.rating = `Rating must be between ${RATING_MIN} and ${RATING_MAX}.`;
  }

  if (!text) {
    errors.text = "Review text is required.";
  } else if (text.length < TEXT_MIN_LENGTH) {
    errors.text = `Review must be at least ${TEXT_MIN_LENGTH} characters.`;
  } else if (text.length > TEXT_MAX_LENGTH) {
    errors.text = `Review must be at most ${TEXT_MAX_LENGTH} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }
  return { valid: true, data: { reviewerName, rating, text } };
}
