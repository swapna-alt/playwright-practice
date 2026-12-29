import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

// The data table: each line is one test case
const badLogins = [
  { name: 'empty username', username: '', password: 'secret_sauce', error: 'Username is required' },
  { name: 'empty password', username: 'standard_user', password: '', error: 'Password is required' },
  { name: 'wrong password', username: 'standard_user', password: 'wrong123', error: 'do not match any user' },
  { name: 'locked out user', username: 'locked_out_user', password: 'secret_sauce', error: 'this user has been locked out' },
];

// Create one test for each line of data
for (const data of badLogins) {
  test(`login fails with ${data.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(data.username, data.password);

    await expect(page.locator('[data-test="error"]')).toContainText(data.error);
  });
}


  test(`login works with a valid user`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
     await loginPage.login('standard_user', 'secret_sauce');

    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });
