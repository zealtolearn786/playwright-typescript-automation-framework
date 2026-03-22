import { test, expect } from '../../fixtures/userFixtures';
import { TestHelpers } from '../../utils/helpers';

test.describe('Authentication Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLogin();
  });

  test('TC-001: should display login page with all required fields', async ({ loginPage }) => {
    await test.step('Verify email field is visible', async () => {
      expect(await loginPage.isEmailFieldVisible()).toBeTruthy();
    });

    await test.step('Verify password field is visible', async () => {
      expect(await loginPage.isPasswordFieldVisible()).toBeTruthy();
    });

    await test.step('Verify login button is visible and enabled', async () => {
      expect(await loginPage.isLoginButtonEnabled()).toBeTruthy();
    });
  });

  test('TC-002: should login successfully with valid credentials', async ({
    loginPage,
    dashboardPage,
    page,
  }) => {
    await test.step('Enter valid credentials', async () => {
      await loginPage.enterEmail(process.env.TEST_USER_EMAIL || 'testuser@example.com');
      await loginPage.enterPassword(process.env.TEST_USER_PASSWORD || 'password123');
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify navigation to dashboard', async () => {
      await page.waitForURL('**/dashboard', { timeout: 10000 });
      expect(page.url()).toContain('dashboard');
    });

    await test.step('Take screenshot of successful login', async () => {
      await loginPage.takeScreenshot('successful-login');
    });
  });

  test('TC-003: should display error message with invalid email', async ({ loginPage }) => {
    await test.step('Enter invalid email', async () => {
      await loginPage.enterEmail('invalid-email@example.com');
      await loginPage.enterPassword('Password123!');
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify error message is displayed', async () => {
      const isVisible = await loginPage.isErrorMessageVisible();
      expect(isVisible).toBeTruthy();
    });
  });

  test('TC-004: should display error message with incorrect password', async ({ loginPage }) => {
    await test.step('Enter correct email but incorrect password', async () => {
      await loginPage.enterEmail(process.env.TEST_USER_EMAIL || 'testuser@example.com');
      await loginPage.enterPassword('wrongpassword');
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify error message is displayed', async () => {
      const isVisible = await loginPage.isErrorMessageVisible();
      expect(isVisible).toBeTruthy();
    });
  });

  test('TC-005: should validate empty email field', async ({ loginPage }) => {
    await test.step('Leave email field empty', async () => {
      await loginPage.enterPassword(process.env.TEST_USER_PASSWORD || 'password123');
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify validation error', async () => {
      const isVisible = await loginPage.isErrorMessageVisible();
      expect(isVisible).toBeTruthy();
    });
  });

  test('TC-006: should validate empty password field', async ({ loginPage }) => {
    await test.step('Leave password field empty', async () => {
      await loginPage.enterEmail(process.env.TEST_USER_EMAIL || 'testuser@example.com');
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify validation error', async () => {
      const isVisible = await loginPage.isErrorMessageVisible();
      expect(isVisible).toBeTruthy();
    });
  });

  test('TC-007: should login with remember me option', async ({ loginPage, page }) => {
    await test.step('Login with remember me checked', async () => {
      await loginPage.loginWithRememberMe(
        process.env.TEST_USER_EMAIL || 'testuser@example.com',
        process.env.TEST_USER_PASSWORD || 'password123',
      );
    });

    await test.step('Verify dashboard is displayed', async () => {
      await page.waitForURL('**/dashboard', { timeout: 10000 });
      expect(page.url()).toContain('dashboard');
    });
  });
});