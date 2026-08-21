import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StarRating } from "./star-rating";

describe("StarRating", () => {
  it("exposes the rating through an accessible label", () => {
    render(<StarRating value={4} />);
    expect(screen.getByRole("img")).toHaveAttribute(
      "aria-label",
      "Rated 4.0 out of 5 stars",
    );
  });

  it("clamps values above five", () => {
    render(<StarRating value={9} />);
    expect(screen.getByRole("img")).toHaveAttribute(
      "aria-label",
      "Rated 5.0 out of 5 stars",
    );
  });

  it("clamps negative values to zero", () => {
    render(<StarRating value={-2} />);
    expect(screen.getByRole("img")).toHaveAttribute(
      "aria-label",
      "Rated 0.0 out of 5 stars",
    );
  });

  it("renders ten star icons in total (base layer plus fill overlay)", () => {
    const { container } = render(<StarRating value={3} />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs).toHaveLength(10);
  });
});
