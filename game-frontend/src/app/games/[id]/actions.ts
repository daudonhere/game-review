"use server";

import { revalidatePath } from "next/cache";
import { createReview } from "@/lib/api/client";
import { validateReviewInput } from "@/lib/validation";
import type { ReviewFormState } from "@/types";

export async function submitReview(
  _prevState: ReviewFormState,
  formData: FormData,
): Promise<ReviewFormState> {
  const gameId = String(formData.get("gameId") ?? "");
  if (!gameId) {
    return { status: "error", message: "Missing game reference." };
  }

  const result = validateReviewInput({
    reviewerName: String(formData.get("reviewerName") ?? ""),
    rating: Number(formData.get("rating") ?? 0),
    text: String(formData.get("text") ?? ""),
  });

  if (!result.valid) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
    };
  }

  try {
    await createReview(gameId, result.data);
  } catch (error) {
    console.error(`Failed to submit review for game ${gameId}:`, error);
    return {
      status: "error",
      message: "Something went wrong while submitting your review. Try again.",
    };
  }

  // Bust the ISR cache so the new review appears immediately for everyone.
  revalidatePath(`/games/${gameId}`);
  revalidatePath("/");

  return { status: "success", message: "Review submitted. Thanks for sharing!" };
}
