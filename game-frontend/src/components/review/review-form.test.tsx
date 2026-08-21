import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ReviewForm } from "./review-form";
import type { ReviewFormState } from "@/types";

const idleState: ReviewFormState = { status: "idle" };

describe("ReviewForm", () => {
  it("renders name, rating group, and text fields", () => {
    render(<ReviewForm gameId="hades" onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
    expect(screen.getByRole("radiogroup", { name: /select a rating/i }));
    expect(screen.getByLabelText(/your review/i)).toBeInTheDocument();
  });

  it("submits the form with the entered values and chosen rating", async () => {
    const user = userEvent.setup();
    const onSubmit = vi
      .fn()
      .mockResolvedValue({ status: "success" } as ReviewFormState);
    render(<ReviewForm gameId="hades" onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/your name/i), "Daud");
    await user.click(screen.getByRole("radio", { name: "4 stars" }));
    await user.type(
      screen.getByLabelText(/your review/i),
      "Combat feels great and the story keeps improving.",
    );
    await user.click(screen.getByRole("button", { name: /submit review/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    const formData = onSubmit.mock.calls[0][1] as FormData;
    expect(formData.get("gameId")).toBe("hades");
    expect(formData.get("reviewerName")).toBe("Daud");
    expect(formData.get("rating")).toBe("4");
    expect(String(formData.get("text"))).toContain("Combat feels great");
  });

  it("shows the success message returned by the action", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue({
      status: "success",
      message: "Review submitted. Thanks for sharing!",
    } as ReviewFormState);

    const { rerender } = render(
      <ReviewForm gameId="hades" onSubmit={onSubmit} />,
    );

    await user.type(screen.getByLabelText(/your name/i), "Daud");
    await user.click(screen.getByRole("radio", { name: "5 stars" }));
    await user.type(
      screen.getByLabelText(/your review/i),
      "Loved every single run of this game.",
    );
    await user.click(screen.getByRole("button", { name: /submit review/i }));

    rerender(<ReviewForm gameId="hades" onSubmit={onSubmit} />);

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Review submitted. Thanks for sharing!",
    );
  });
});
