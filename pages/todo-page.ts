import { type Page } from '@playwright/test';

export class TodoPage {
  page: Page;

  // Runs when a test creates a TodoPage. It stores the browser tab.
  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
  }

  async addTodo(text: string) {
    const newTodo = this.page.getByPlaceholder('What needs to be done?');
    await newTodo.fill(text);
    await newTodo.press('Enter');
  }

  async completeTodo(text: string) {
    const checkTodo = this.page.getByRole('listitem').filter({ has: this.page.getByText(text, { exact: true }) });
    await checkTodo.getByRole('checkbox').check();
}
}