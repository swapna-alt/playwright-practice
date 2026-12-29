import { test, expect } from '@playwright/test';

// Precondition: open the pop-ups page
test.beforeEach(async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
});

test('clicking OK on the confirm box shows Ok', async ({ page }) => {
  // Get ready: when a pop-up appears, click OK
  page.once('dialog', dialog => dialog.accept());

  // This click opens the pop-up
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  // Expected result
  await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});

test('clicking Cancel on the confirm box shows Cancel', async ({ page }) => {
  // Get ready: when a pop-up appears, click Cancel
  page.once('dialog', dialog => dialog.dismiss());

  // This click opens the pop-up
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  // Expected result
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});

test('typing a name in the prompt shows that name', async ({ page }) => {
  // Get ready: when a pop-up appears, type a name, then click OK
  page.once('dialog', dialog => dialog.accept('Swapna'));

  // This click opens the pop-up
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

  // Expected result
  await expect(page.locator('#result')).toHaveText('You entered: Swapna');
});