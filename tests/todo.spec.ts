import { test, expect, type Page } from '@playwright/test';

// Reusable step: add one item to the list
async function addTodo(page: Page, text: string) {
    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill(text);
    await newTodo.press('Enter');
}

// Reusable step: tick an item
async function completeTodo(page: Page, text: string) {
    const checkTodo = page.getByRole('listitem').filter({ has: page.getByText(text, { exact: true }) });
    await checkTodo.getByRole('checkbox').check();

}

// Precondition: open the app before every test
test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
});


test('completing a to-do lowers the items left count', async ({ page }) => {

    // Step 2: add two items
    await addTodo(page, 'Buy milk');
    await addTodo(page, 'Call bank');



    // Step 3: tick "Buy milk"

    await completeTodo(page, 'Buy milk');

    // Expected result
    await expect(page.getByText('1 item left')).toBeVisible();
});



test('completing two of three to-dos leaves one item', async ({ page }) => {


    // Step 2: add three items
    await addTodo(page, 'Buy milk');
    await addTodo(page, 'Call bank');
    await addTodo(page, 'Pay rent');


    // Step 3: tick "Buy milk"
   await completeTodo(page, 'Buy milk');

    // Step 3: tick "Call bank"
   await completeTodo(page, 'Call bank');

    // Expected result
    await expect(page.getByText('1 item left')).toBeVisible();
});

test('active filter shows only incomplete to-dos', async ({ page }) => {

    // Step 2: add two items
    await addTodo(page, 'Buy milk');
    await addTodo(page, 'Call bank');

    // Step 3: tick "Buy milk"
    await completeTodo(page, 'Buy milk');

    // Click a link by its name
    await page.getByRole('link', { name: 'Active' }).click();

    // Expected: the finished item is hidden
    await expect(page.getByText('Buy milk')).not.toBeVisible();

    // Expected: the unfinished item is still showing
    await expect(page.getByText('Call bank')).toBeVisible();
});

test('completing an item does not affect one with a similar name', async ({ page }) => {
    await addTodo(page, 'Buy milk');
    await addTodo(page, 'Buy milk powder');

    await completeTodo(page, 'Buy milk');

    await expect(page.getByText('1 item left')).toBeVisible();
});