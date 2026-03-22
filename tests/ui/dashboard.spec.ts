import { test, expect } from '../../fixtures/userFixtures';

test.describe('Dashboard Tests', () => {
  test('TC-008: should display dashboard after successful login', async ({
    authenticatedPage,
    dashboardPage,
  }) => {
    await test.step('Navigate to dashboard', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify welcome message is visible', async () => {
      const message = await dashboardPage.getWelcomeMessage();
      expect(message).toBeTruthy();
    });

    await test.step('Verify dashboard header is visible', async () => {
      const isVisible = await dashboardPage.isDashboardHeaderVisible();
      expect(isVisible).toBeTruthy();
    });

    await test.step('Take screenshot of dashboard', async () => {
      await dashboardPage.takeScreenshot('dashboard-view');
    });
  });

  test('TC-009: should logout successfully', async ({ authenticatedPage, dashboardPage, page }) => {
    await test.step('Navigate to dashboard', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify logout button is visible', async () => {
      const isVisible = await dashboardPage.isLogoutButtonVisible();
      expect(isVisible).toBeTruthy();
    });

    await test.step('Click logout button', async () => {
      await dashboardPage.logout();
    });

    await test.step('Verify redirect to login page', async () => {
      await page.waitForURL('**/login', { timeout: 5000 });
      expect(page.url()).toContain('login');
    });
  });

  test('TC-010: should display user name on dashboard', async ({
    authenticatedPage,
    dashboardPage,
  }) => {
    await test.step('Navigate to dashboard', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Get user name from dashboard', async () => {
      const userName = await dashboardPage.getUserName();
      expect(userName).toBeTruthy();
    });

    await test.step('Verify user name matches expected value', async () => {
      const userName = await dashboardPage.getUserName();
      const expectedName = process.env.TEST_USER_NAME || 'Test User';
      expect(userName).toContain(expectedName);
    });
  });

  test('TC-011: should navigate to profile from user menu', async ({
    authenticatedPage,
    dashboardPage,
    page,
  }) => {
    await test.step('Navigate to dashboard', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Open user menu and navigate to profile', async () => {
      await dashboardPage.navigateToProfile();
    });

    await test.step('Verify profile page is loaded', async () => {
      await page.waitForURL('**/profile', { timeout: 5000 });
      expect(page.url()).toContain('profile');
    });
  });

  test('TC-012: should navigate to settings from user menu', async ({
    authenticatedPage,
    dashboardPage,
    page,
  }) => {
    await test.step('Navigate to dashboard', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Open user menu and navigate to settings', async () => {
      await dashboardPage.navigateToSettings();
    });

    await test.step('Verify settings page is loaded', async () => {
      await page.waitForURL('**/settings', { timeout: 5000 });
      expect(page.url()).toContain('settings');
    });
  });
});