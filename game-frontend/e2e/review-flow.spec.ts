import { expect, test } from "@playwright/test";

test("browse the catalog, open a game, and submit a review", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /discover & review/i }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Hades" })).toBeVisible();

  await page.getByRole("link", { name: /view details and reviews for hades/i }).click();

  await expect(
    page.getByRole("heading", { name: "Hades", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /community reviews/i }),
  ).toBeVisible();
  await expect(page.getByText("Rizky")).toBeVisible();

  const reviewerName = `Playwright ${Date.now()}`;
  const reviewText =
    "Automated end to end run confirming new reviews appear instantly.";

  await page.getByLabel(/your name/i).fill(reviewerName);
  await page.getByRole("radio", { name: "5 stars" }).click();
  await page.getByLabel(/your review/i).fill(reviewText);
  await page.getByRole("button", { name: /submit review/i }).click();

  await expect(page.getByRole("status")).toContainText(/thanks for sharing/i);
  await expect(page.getByText(reviewerName)).toBeVisible();
  await expect(page.getByText(reviewText)).toBeVisible();
});

test("pagination navigates between catalog pages", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Elden Ring" })).toBeVisible();
  await page.goto("/?page=3");
  await expect(page.getByRole("heading", { name: "Portal 2" })).toBeVisible();

  await page.getByLabel("Page 1").click();
  await expect(page.getByRole("heading", { name: "Elden Ring" })).toBeVisible();
});

test("unknown game ids show the not found page", async ({ page }) => {
  await page.goto("/games/this-game-does-not-exist");

  await expect(
    page.getByRole("heading", { name: /game over/i }),
  ).toBeVisible();
});
