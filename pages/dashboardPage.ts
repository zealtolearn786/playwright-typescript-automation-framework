import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class DashboardPage extends BasePage {
  private welcomeMessage = this.page.locator('[data-testid="welcome-message"]');
  private logoutButton = this.page.locator('button:has-text("Logout")');
  private userMenu = this.page.locator('[data-testid="user-menu"]');
  private profileLink = this.page.locator('a:has-text("Profile")');
  private settingsLink = this.page.locator('a:has-text("Settings")');
  private dashboardHeader = this.page.locator('[data-testid="dashboard-header"]');
  private userName = this.page.locator('[data-testid="user-name"]');

  constructor(page: Page) {
    super(page);
  }

  async navigateToDashboard(): Promise<void> {
    this.logger.info('Navigating to dashboard');
    await this.goto('/dashboard');
    await this.waitForElement(this.dashboardHeader);
  }

  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.welcomeMessage);
  }

  async getUserName(): Promise<string> {
    return await this.getText(this.userName);
  }

  async logout(): Promise<void> {
    this.logger.info('Logging out');
    await this.logoutButton.click();
    await this.page.waitForURL('**/login', { timeout: 5000 });
  }

  async clickUserMenu(): Promise<void> {
    this.logger.info('Clicking user menu');
    await this.userMenu.click();
  }

  async navigateToProfile(): Promise<void> {
    await this.clickUserMenu();
    await this.profileLink.click();
    await this.page.waitForURL('**/profile', { timeout: 5000 });
  }

  async navigateToSettings(): Promise<void> {
    await this.clickUserMenu();
    await this.settingsLink.click();
    await this.page.waitForURL('**/settings', { timeout: 5000 });
  }

  async isLogoutButtonVisible(): Promise<boolean> {
    return await this.isVisible(this.logoutButton);
  }

  async isDashboardHeaderVisible(): Promise<boolean> {
    return await this.isVisible(this.dashboardHeader);
  }
}