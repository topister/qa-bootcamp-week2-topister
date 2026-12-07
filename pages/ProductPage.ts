import { Page, Locator } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly name: Locator;
  readonly unitPrice: Locator;
  readonly addToCartButton: Locator;
  readonly cartQuantity: Locator;

  constructor(page: Page) {
    this.page = page;
    this.name = page.locator('[data-test="product-name"]');
    this.unitPrice = page.locator('[data-test="unit-price"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.cartQuantity = page.locator('[data-test="cart-quantity"]');
  }

  private toCents(text: string): number {
    return Math.round(Number(text.replace(/[^0-9.]/g, "")) * 100);
  }

  async getPriceInCents(): Promise<number> {
    const priceText = await this.unitPrice.innerText();
    return this.toCents(priceText);
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
