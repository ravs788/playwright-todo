import { test, expect } from '@playwright/test';
import usersData from '../test-data/login-users.json';
import { LoginPage } from '../pages/LoginPage';

for (const user of usersData) {
  test(`should test login functionality`, async ({ page, baseURL }) => {
    const loginPage = new LoginPage(page, baseURL!);
    await loginPage.goto();
    await loginPage.login(user.username, user.password);
    await expect(page.getByText(/todo list/i)).toBeVisible();
  });
}
