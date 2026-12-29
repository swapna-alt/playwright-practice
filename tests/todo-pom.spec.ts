import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/todo-page';

test('adding two to-dos shows 2 items left', async ({ page }) => {
  const todoPage = new TodoPage(page);

  await todoPage.open();
  await todoPage.addTodo('Buy milk');
  await todoPage.addTodo('Call bank');

  await expect(page.getByText('2 items left')).toBeVisible();
});

test('completing one of two to-dos shows 1 item left', async ({ page }) => {
  const todoPage = new TodoPage(page);

  // Open the app
  
  await todoPage.open();

  // Add "Buy milk" and "Call bank"
   await todoPage.addTodo('Buy milk');
  await todoPage.addTodo('Call bank');

  // Complete "Buy milk"
  await todoPage.completeTodo('Buy milk');

  // Expected: 1 item left
    await expect(page.getByText('1 item left')).toBeVisible();

});

