import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test('logging out returns to the login page with empty fields', async ({ page }) => {
  // Log in with valid credentials
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

  // Open the left menu and click Logout
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByText('Logout', { exact: true }).click();

  // Expected: the login page is shown with empty fields
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page.getByPlaceholder('Username')).toHaveValue('');
  await expect(page.getByPlaceholder('Password')).toHaveValue('');

   // Expected: the products page can't be opened after logging out
  await page.goto('https://www.saucedemo.com/inventory.html');
   await expect(page.locator('[data-test="error"]')).toContainText('when you are logged in');

});