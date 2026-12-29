import { test, expect } from '@playwright/test';

// Precondition: open the form before every test
test.beforeEach(async ({ page }) => {
    await page.goto('https://www.selenium.dev/selenium/web/web-form.html');
});

test('submitting the form shows a confirmation', async ({ page }) => {
    // Type in a text box
    await page.getByLabel('Text input').fill('Swapna');

    // Choose "Two" from the dropdown
    await page.getByLabel('Dropdown (select)').selectOption('Two');

    // Tick a checkbox
    await page.getByLabel('Default checkbox').check();

    // Click the Submit button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected result: the confirmation page is shown
    await expect(page.getByRole('heading', { name: 'Form submitted' })).toBeVisible();
    await expect(page.getByText('Received!')).toBeVisible();
});

test('form fields keep the values entered', async ({ page }) => {
    // Step 1: type "Hello" in Textarea
    await page.getByLabel('Textarea').fill('Hello');

    // Step 2: untick "Checked checkbox"
    await page.getByLabel('Checked checkbox').uncheck();

    // Step 3: select "Default radio"
    await page.getByLabel('Default radio').check();

    // Expected: Textarea contains "Hello"
    await expect(page.getByLabel('Textarea')).toHaveValue('Hello');

    // Expected: "Checked checkbox" is not ticked
    await expect(page.getByLabel('Checked checkbox')).not.toBeChecked();


    // Expected: "Default radio" is selected
    await expect(page.getByLabel('Default radio')).toBeChecked();

});