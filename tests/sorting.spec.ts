import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test('sorting by price low to high shows the cheapest product first', async ({ page }) => {
    // Open the site and log in
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    // Sort by "Price (low to high)"
    await page.locator('[data-test="product-sort-container"]').selectOption('Price (low to high)');


    // Expected: the FIRST product contains "Sauce Labs Onesie"
    await expect(page.locator('[data-test="inventory-item"]').first()).toContainText("Sauce Labs Onesie");

});