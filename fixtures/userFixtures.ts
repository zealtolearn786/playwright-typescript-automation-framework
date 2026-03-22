import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { DashboardPage } from '../pages/dashboardPage';
//import * as dotenv from 'dotenv';
import * as dotenv from '../.env';

dotenv.config();

export type TestFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  authenticatedPage: Page;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    try {
      // Perform login
      await loginPage.navigateToLogin();
      await loginPage.login(
        process.env.TEST_USER_EMAIL || 'test@example.com',
        process.env.TEST_USER_PASSWORD || 'password123',
      );

      // Wait for navigation to dashboard
      await page.waitForURL('**/dashboard', { timeout: 10000 });
    } catch (error) {
      console.error('Authentication failed:', error);
    }

    await use(page);

    // Cleanup
    try {
      const dashboardPage = new DashboardPage(page);
      await dashboardPage.logout();
    } catch (error) {
      console.log('Logout failed, but test completed');
    }
  },
});

export { expect } from '@playwright/test';