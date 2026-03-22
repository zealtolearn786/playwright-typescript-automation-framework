import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

export class BasePage {
  protected page: Page;
  protected logger: Logger;

  constructor(page: Page) {
    this.page = page;
    this.logger = new Logger();
  }

  async goto(url: string): Promise<void> {
    this.logger.info(`Navigating to ${url}`);
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  async click(locator: Locator | string): Promise<void> {
    const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
    this.logger.info(`Clicking on element: ${locator}`);
    await element.click();
  }

  async fill(locator: Locator | string, text: string): Promise<void> {
    const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
    this.logger.info(`Filling text "${text}" into element: ${locator}`);
    await element.fill(text);
  }

  async getText(locator: Locator | string): Promise<string> {
    const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
    const text = await element.textContent();
    return text || '';
  }

  async isVisible(locator: Locator | string): Promise<boolean> {
    const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
    return await element.isVisible();
  }

  async isEnabled(locator: Locator | string): Promise<boolean> {
    const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
    return await element.isEnabled();
  }

  async waitForElement(locator: Locator | string, timeout: number = 5000): Promise<void> {
    const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
    this.logger.info(`Waiting for element: ${locator}`);
    await element.waitFor({ timeout });
  }

  async takeScreenshot(name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `screenshots/${name}-${timestamp}.png`;
    this.logger.info(`Taking screenshot: ${filename}`);
    await this.page.screenshot({ path: filename });
  }

  async getUrl(): Promise<string> {
    return this.page.url();
  }

  async reload(): Promise<void> {
    this.logger.info('Reloading page');
    await this.page.reload();
  }

  async goBack(): Promise<void> {
    this.logger.info('Going back');
    await this.page.goBack();
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async switchToFrame(frameSelector: string): Promise<Page> {
    this.logger.info(`Switching to frame: ${frameSelector}`);
    return await this.page.frameLocator(frameSelector).owner() || this.page;
  }

  async selectOption(locator: Locator | string, value: string): Promise<void> {
    const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
    this.logger.info(`Selecting option: ${value}`);
    await element.selectOption(value);
  }

  async acceptAlert(): Promise<void> {
    this.logger.info('Accepting alert');
    this.page.once('dialog', (dialog) => dialog.accept());
  }

  async dismissAlert(): Promise<void> {
    this.logger.info('Dismissing alert');
    this.page.once('dialog', (dialog) => dialog.dismiss());
  }

  async getAlertMessage(): Promise<string> {
    let message = '';
    this.page.once('dialog', (dialog) => {
      message = dialog.message();
      dialog.accept();
    });
    return message;
  }

  async pressKey(key: string): Promise<void> {
    this.logger.info(`Pressing key: ${key}`);
    await this.page.keyboard.press(key);
  }

  async type(text: string): Promise<void> {
    this.logger.info(`Typing: ${text}`);
    await this.page.keyboard.type(text);
  }

  async hoverOver(locator: Locator | string): Promise<void> {
    const element = typeof locator === 'string' ? this.page.locator(locator) : locator;
    this.logger.info(`Hovering over element: ${locator}`);
    await element.hover();
  }

  async dragAndDrop(source: string, target: string): Promise<void> {
    this.logger.info(`Dragging from ${source} to ${target}`);
    await this.page.dragAndDrop(source, target);
  }
}