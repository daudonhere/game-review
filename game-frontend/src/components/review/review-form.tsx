"use client";

import { useActionState, useState } from "react";
import { Loader2, Send, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { ReviewFormState } from "@/types";

interface ReviewFormProps {
  gameId: string;
  onSubmit: (
    state: ReviewFormState,
    formData: FormData,
  ) => Promise<ReviewFormState>;
}

const INITIAL_STATE: ReviewFormState = { status: "idle" };

export function ReviewForm({ gameId, onSubmit }: ReviewFormProps) {
  const [state, formAction, isPending] = useActionState(
    onSubmit,
    INITIAL_STATE,
  );
  const [prevStatus, setPrevStatus] = useState(state.status);
  const [successCount, setSuccessCount] = useState(0);

  // Adjusting state during render is the React-recommended alternative
  // to doing it in an effect. Remounting the fields via `key` resets them.
  if (state.status !== prevStatus) {
    setPrevStatus(state.status);
    if (state.status === "success") setSuccessCount((count) => count + 1);
  }

  return (
    <div className="flex flex-col gap-4">
      <ReviewFormFields
        key={successCount}
        gameId={gameId}
        formAction={formAction}
        isPending={isPending}
      />
      <StatusMessage state={state} />
    </div>
  );
}

interface ReviewFormFieldsProps {
  gameId: string;
  formAction: (formData: FormData) => void;
  isPending: boolean;
}

function ReviewFormFields({
  gameId,
  formAction,
  isPending,
}: ReviewFormFieldsProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const displayedRating = hoveredRating || rating;

  return (
    <form
      action={formAction}
      className="glass-strong flex flex-col gap-4 rounded-xl p-4 sm:p-6"
    >
      <input type="hidden" name="gameId" value={gameId} />
      <input type="hidden" name="rating" value={rating} />

      <div>
        <h3 className="font-heading text-lg font-semibold">Write a review</h3>
        <p className="text-sm text-muted-foreground">
          Share your experience — your review appears instantly.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="flex flex-col gap-2">
          <Label htmlFor="reviewerName">Your name</Label>
          <Input
            id="reviewerName"
            name="reviewerName"
            placeholder="e.g. Daud"
            maxLength={60}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <Label>Rating</Label>
          <StarPicker
            rating={rating}
            displayedRating={displayedRating}
            onSelect={setRating}
            onHover={setHoveredRating}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="text">Your review</Label>
        <Textarea
          id="text"
          name="text"
          placeholder="What did you like or dislike? (min. 10 characters)"
          rows={4}
          required
        />
      </div>

      <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
        {isPending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          <Send className="size-4" aria-hidden />
        )}
        {isPending ? "Submitting…" : "Submit review"}
      </Button>
    </form>
  );
}

const StarPicker = ({
  rating,
  displayedRating,
  onSelect,
  onHover,
}: {
  rating: number;
  displayedRating: number;
  onSelect: (value: number) => void;
  onHover: (value: number) => void;
}) => (
  <div
    role="radiogroup"
    aria-label="Select a rating from 1 to 5 stars"
    className="flex items-center gap-1 py-1.5"
    onMouseLeave={() => onHover(0)}
  >
    {[1, 2, 3, 4, 5].map((value) => (
      <button
        key={value}
        type="button"
        role="radio"
        aria-checked={rating === value}
        aria-label={`${value} star${value > 1 ? "s" : ""}`}
        onClick={() => onSelect(value)}
        onMouseEnter={() => onHover(value)}
        className="rounded outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <Star
          className={cn(
            "size-6 transition-colors",
            value <= displayedRating
              ? "fill-yellow-400 text-yellow-400"
              : "text-muted-foreground/50 hover:text-yellow-400/60",
          )}
        />
      </button>
    ))}
  </div>
);

const StatusMessage = ({ state }: { state: ReviewFormState }) => {
  if (state.status === "idle" || !state.message) return null;
  return (
    <p
      role="status"
      className={cn(
        "text-sm font-medium",
        state.status === "success" ? "text-emerald-400" : "text-destructive",
      )}
    >
      {state.message}
    </p>
  );
};
