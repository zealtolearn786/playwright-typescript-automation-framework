import { Page, expect } from '@playwright/test';
import { Logger } from './logger';

export class TestHelpers {
  private static logger = new Logger();

  /**
   * Wait for API response
   */
  static async waitForAPIResponse(
    page: Page,
    urlPattern: string | RegExp,
    timeout: number = 5000,
  ): Promise<void> {
    await page.waitForResponse(
      (response) => {
        const regex = typeof urlPattern === 'string' ? new RegExp(urlPattern) : urlPattern;
        return regex.test(response.url());
      },
      { timeout },
    );
  }

  /**
   * Perform API call for test data setup
   */
  static async makeAPIRequest(
    page: Page,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    data?: Record<string, any>,
  ): Promise<Record<string, any>> {
    this.logger.info(`Making ${method} request to ${url}`);
    const response = await page.request[method.toLowerCase() as any](url, { data });
    return await response.json();
  }

  /**
   * Upload file
   */
  static async uploadFile(page: Page, inputSelector: string, filePath: string): Promise<void> {
    this.logger.info(`Uploading file: ${filePath}`);
    await page.locator(inputSelector).setInputFiles(filePath);
  }

  /**
   * Wait for multiple elements
   */
  static async waitForElements(page: Page, selectors: string[]): Promise<void> {
    this.logger.info(`Waiting for ${selectors.length} elements`);
    for (const selector of selectors) {
      await page.locator(selector).waitFor({ timeout: 5000 });
    }
  }

  /**
   * Get all text values from elements
   */
  static async getAllTextValues(page: Page, selector: string): Promise<string[]> {
    this.logger.info(`Getting all text values for selector: ${selector}`);
    return await page.locator(selector).allTextContents();
  }

  /**
   * Generate random email
   */
  static generateRandomEmail(): string {
    return `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`;
  }

  /**
   * Generate random string
   */
  static generateRandomString(length: number = 10): string {
    return Math.random().toString(36).substring(2, 2 + length);
  }

  /**
   * Generate random number
   */
  static generateRandomNumber(min: number = 1, max: number = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Delay execution
   */
  static async delay(milliseconds: number): Promise<void> {
    this.logger.debug(`Delaying for ${milliseconds}ms`);
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
  }

  /**
   * Retry mechanism
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000,
  ): Promise<T> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        this.logger.info(`Attempt ${attempt} of ${maxAttempts}`);
        return await fn();
      } catch (error) {
        if (attempt === maxAttempts) {
          this.logger.error(`Max retries (${maxAttempts}) exceeded`);
          throw error;
        }
        await this.delay(delayMs);
      }
    }
    throw new Error('Max retries exceeded');
  }

  /**
   * Get element count
   */
  static async getElementCount(page: Page, selector: string): Promise<number> {
    return await page.locator(selector).count();
  }

  /**
   * Check if element exists
   */
  static async elementExists(page: Page, selector: string): Promise<boolean> {
    return (await page.locator(selector).count()) > 0;
  }

  /**
   * Set local storage
   */
  static async setLocalStorage(
    page: Page,
    key: string,
    value: string,
  ): Promise<void> {
    await page.evaluate(([k, v]) => {
      localStorage.setItem(k, v);
    }, [key, value]);
  }

  /**
   * Get local storage
   */
  static async getLocalStorage(page: Page, key: string): Promise<string | null> {
    return await page.evaluate(([k]) => {
      return localStorage.getItem(k);
    }, [key]);
  }

  /**
   * Clear local storage
   */
  static async clearLocalStorage(page: Page): Promise<void> {
    await page.evaluate(() => {
      localStorage.clear();
    });
  }

  /**
   * Execute JavaScript
   */
  static async executeScript(page: Page, script: string): Promise<any> {
    return await page.evaluate(script);
  }
}