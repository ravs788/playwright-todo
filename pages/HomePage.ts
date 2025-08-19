import { Page } from '@playwright/test';

/**
 * Page Object for the Home page.
 * Adjust URL and add methods as needed to match your app.
 */
export class HomePage {
  readonly page: Page;
  readonly baseUrl: string;
  readonly header: ReturnType<Page['locator']>;
  readonly navHome: ReturnType<Page['getByRole']>;
  readonly navCreateTodo: ReturnType<Page['getByRole']>;
  readonly navAdminPanel: ReturnType<Page['getByRole']>;
  readonly logoutButton: ReturnType<Page['getByRole']>;
  readonly createNewTodoButton: ReturnType<Page['getByRole']>;
  readonly todoTable: ReturnType<Page['locator']>;
  readonly titleInput: ReturnType<Page['getByPlaceholder']>;

  constructor(page: Page, baseUrl: string) {
    this.page = page;
    this.baseUrl = baseUrl;
    this.header = page.locator('h1', { hasText: 'Todo List App' });
    this.navHome = page.getByRole('link', { name: 'Home' });
    this.navCreateTodo = page.getByRole('link', { name: 'Create Todo' });
    this.navAdminPanel = page.getByRole('link', { name: 'Admin Panel' });
    this.logoutButton = page.getByRole('button', { name: /logout/i });
    this.createNewTodoButton = page.getByRole('link', { name: 'Create Todo' });
    this.todoTable = page.locator('table.table.table-striped');
    this.titleInput = page.getByPlaceholder('Title');
  }

  async goto() {
    await this.page.goto(this.baseUrl + '/');
    await this.page.waitForLoadState('networkidle');
    await this.header.waitFor({ state: 'visible', timeout: 5000 });
  }

  // Example: check if a welcome message or user's name appears
  async isLoaded(): Promise<boolean> {
    return this.page.locator('text=Todo').isVisible();
  }

  async clickNavHome() {
    await this.navHome.click();
  }

  async clickNavCreateTodo() {
    await this.navCreateTodo.click();
  }

  async clickNavAdminPanel() {
    await this.navAdminPanel.click();
  }

  async clickCreateNewTodo() {
    await this.createNewTodoButton.click();
  }

  async logout() {
    await this.logoutButton.click();
  }

  async getTodoRows() {
    return this.todoTable.locator('tbody tr');
  }
}
