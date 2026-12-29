import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { ProductsPage } from '../pages/products-page';
import { CheckoutPage } from '../pages/checkout-page';

// Precondition: logged in, with the backpack in an open cart
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  const productsPage = new ProductsPage(page);
  await productsPage.addToCart('Sauce Labs Backpack');
  await productsPage.openCart();
});

test('completing checkout shows the thank you message', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.startCheckout();
  await checkoutPage.fillDetails('Test', 'User', '560001');
  await checkoutPage.finish();

  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});

test('checkout without a first name shows an error', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.startCheckout();
  await checkoutPage.fillDetails('', 'User', '560001');
  
  await expect(page.getByText('First Name is required')).toBeVisible();
});