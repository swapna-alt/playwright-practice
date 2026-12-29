import { test, expect } from '@playwright/test';

// Precondition: open the page with the tables
test.beforeEach(async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/tables');
});

test('Jason owes $100.00', async ({ page }) => {
  // Use the first table only
  const table = page.locator('#table1');

  // Find the row that contains "Jason"
  const row = table.getByRole('row').filter({ hasText: 'Jason' });

  // Expected: that row shows the right amount
  await expect(row).toContainText('$100.00');
});

test('Franks details', async ({ page }) => {
  // Use the first table only
  const table = page.locator('#table1');

  // Find the row that contains "Frank"
  const row = table.getByRole('row').filter({ hasText: 'Frank' });

  // Expected: that row shows the right amount
  await expect(row).toContainText('$51.00');

  // Expected: that row shows the right email
  await expect(row).toContainText('fbach@yahoo.com');
});

test('Number of rows', async ({ page }) => {
  // Use the first table only
  const table = page.locator('#table1');

  // Expected: that number of rows is 5
  await expect(table.getByRole('row')).toHaveCount(5);
 
});