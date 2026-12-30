import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { ProductsPage } from '../pages/products-page';

// Precondition: logged in
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('adding a product shows 1 on the cart icon', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  await productsPage.addToCart('Sauce Labs Backpack');

  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});

test('adding two products shows 2 on the cart icon', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  // Add "Sauce Labs Backpack"
  await productsPage.addToCart('Sauce Labs Backpack');

  // Add "Sauce Labs Bike Light"
  await productsPage.addToCart('Sauce Labs Bike Light');

  // Expected: the cart icon shows 2
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');

});

test('cart shows only the product that was added', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  // Add "Sauce Labs Backpack"
  await productsPage.addToCart('Sauce Labs Backpack');

  // Open the cart
  await productsPage.openCart();

  // Expected: "Sauce Labs Backpack" is visible
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  // Expected: "Sauce Labs Bike Light" is NOT visible
  await expect(page.getByText('Sauce Labs Bike Light')).not.toBeVisible();

});

test('removing the only product clears the cart number', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  // Add "Sauce Labs Backpack"
  await productsPage.addToCart('Sauce Labs Backpack');
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // Open the cart
  await productsPage.openCart();

  // Remove "Sauce Labs Backpack"
  await productsPage.removeFromCart('Sauce Labs Backpack');

  // Expected: Cart icon shows none
  await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();

});