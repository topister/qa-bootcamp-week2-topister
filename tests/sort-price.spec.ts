import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test('sorting by "Price (Low - High)" shows every price in ascending order', async ({ page }) => {
  const home = new HomePage(page);

  await home.open();
  await expect(home.productCards.first()).toBeVisible();

  await home.sortBy("Price (Low - High)");
  await expect(home.sortSelect).toHaveValue("price,asc");

  // Retries until the re-rendered results come back ascending — no fixed wait
  await expect
    .poll(
      async () => {
        const prices = await home.priceValues();
        return prices.length > 0 && prices.every((price, i) => price > 0 && (i === 0 || prices[i - 1] <= price));
      },
      { message: "waiting for results re-sorted by price, low to high", timeout: 15_000 },
    )
    .toBe(true);

  const prices = await home.priceValues();
  expect(prices.length).toBeGreaterThan(0);
  expect(prices.every((price) => price > 0), 'no empty or $0.00 prices').toBe(true);
  for (let i = 1; i < prices.length; i++) {
    expect(prices[i], `price #${i + 1} should be >= price #${i}`).toBeGreaterThanOrEqual(prices[i - 1]);
  }
});
