import { type Page } from '@playwright/test';

export class ProductsPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addToCart(productName: string) {
    const product = this.page.locator('[data-test="inventory-item"]').filter({ hasText: productName });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

    async removeFromCart(productName: string) {
    const product = this.page.locator('[data-test="inventory-item"]').filter({ hasText: productName });
    await product.getByRole('button', { name: 'Remove' }).click();
  }
}