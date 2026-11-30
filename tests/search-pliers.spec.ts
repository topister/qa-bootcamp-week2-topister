import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('searching for "pliers" returns only products with "pliers" in the name', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  await homePage.searchFor('pliers');

  // 1. Wait until the new search result cards actually finish rendering
  await expect(homePage.productNames.first()).toBeVisible();

  // 2. Wait until no product name is left without "pliers" (the old unfiltered products are gone)
  await expect(homePage.productNames.filter({ hasNotText: /pliers/i })).toHaveCount(0);
});