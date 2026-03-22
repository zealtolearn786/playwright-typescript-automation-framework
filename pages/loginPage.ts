import { Page, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  // Locators
  private emailInput = this.page.locator('input[name="email"]');
  private passwordInput = this.page.locator('input[name="password"]');
  private loginButton = this.page.locator('button:has-text("Login")');
  private errorMessage = this.page.locator('[data-testid="error-message"]');
  private rememberMeCheckbox = this.page.locator('input[type="checkbox"]');
  private forgotPasswordLink = this.page.locator('a:has-text("Forgot Password")');
  private signUpLink = this.page.locator('a:has-text("Sign Up")');
  private loginPageHeader = this.page.locator('[data-testid="login-header"]');

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin(): Promise<void> {
    this.logger.info('Navigating to login page');
    await this.goto('/login');
    await this.waitForElement(this.loginPageHeader);
  }

  async enterEmail(email: string): Promise<void> {
    this.logger.info(`Entering email: ${email}`);
    await this.emailInput.fill(email);
  }

  async enterPassword(password: string): Promise<void> {
    this.logger.info('Entering password');
    await this.passwordInput.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    this.logger.info('Clicking login button');
    await this.loginButton.click();
  }

  async clickForgotPassword(): Promise<void> {
    this.logger.info('Clicking forgot password link');
    await this.forgotPasswordLink.click();
  }

  async clickSignUp(): Promise<void> {
    this.logger.info('Clicking sign up link');
    await this.signUpLink.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
    await this.page.waitForURL('**/dashboard', { timeout: 10000 });
  }

  async loginWithRememberMe(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.rememberMeCheckbox.click();
    await this.clickLoginButton();
    await this.page.waitForURL('**/dashboard', { timeout: 10000 });
  }

  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  async isErrorMessageVisible(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }

  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.isEnabled(this.loginButton);
  }

  async isEmailFieldVisible(): Promise<boolean> {
    return await this.isVisible(this.emailInput);
  }

  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.isVisible(this.passwordInput);
  }
}