import { Page, Locator, expect } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly navCart: Locator;
  readonly rows: Locator;
  readonly total: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navCart = page.locator('[data-test="nav-cart"]');
    this.rows = page.locator("tbody tr");
    this.total = page.locator('[data-test="cart-total"]');
  }

  private toMoney(cents: number): string {
    return `$${(cents / 100).toFixed(2)}`;
  }

  async open() {
    await this.navCart.click();
  }

  row(name: string): Locator {
    return this.rows.filter({
      has: this.page.getByRole("cell", { name, exact: true }),
    });
  }

  unitPrice(name: string): Locator {
    return this.row(name).locator('[data-test="product-price"]');
  }

  lineTotal(name: string): Locator {
    return this.row(name).locator('[data-test="line-price"]');
  }

  async expectUnitPrice(name: string, cents: number) {
    await expect(this.unitPrice(name)).toHaveText(this.toMoney(cents));
  }

  async expectLineTotal(name: string, cents: number) {
    await expect(this.lineTotal(name)).toHaveText(this.toMoney(cents));
  }

  async expectTotal(cents: number) {
    await expect(this.total).toHaveText(this.toMoney(cents));
  }
}
