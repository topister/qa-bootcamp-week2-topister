import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly inStockCards: Locator;
  readonly sortSelect: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator("a.card");
    this.inStockCards = this.productCards.filter({
      hasNot: page.locator('[data-test="out-of-stock"]'),
    });
    this.sortSelect = page.getByRole("combobox", { name: "sort" });
    this.productPrices = page.locator('[data-test="product-price"]');
  }

  async open() {
    await this.page.goto("/");
  }

  async openInStockProduct(index: number) {
    await this.inStockCards.nth(index).click();
  }
  async openProduct(name: string) {
    await this.productCards.filter({ hasText: name }).first().click();
  }

  async sortBy(label: string) {
    await this.sortSelect.selectOption({ label });
  }

  /** Prices currently rendered on the page, in cents, in DOM order. */
  async priceValues(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map((text) => Math.round(Number(text.replace(/[^0-9.]/g, "")) * 100));
  }
}
