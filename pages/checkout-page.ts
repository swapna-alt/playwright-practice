import { type Page } from '@playwright/test';

export class CheckoutPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async startCheckout() {
    // Click the "Checkout" button
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }

  async fillDetails(firstName: string, lastName: string, postcode: string) {
    // Fill "First Name", "Last Name" and "Zip/Postal Code" (use getByPlaceholder)
     await this.page.getByPlaceholder('First Name').fill(firstName);
     await this.page.getByPlaceholder('Last Name').fill(lastName);
     await this.page.getByPlaceholder('Zip/Postal Code').fill(postcode);
    // Click the "Continue" button
     await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async finish() {
    // Click the "Finish" button
     await this.page.getByRole('button', { name: 'Finish' }).click();
  }
}