import { Page, Locator } from '@playwright/test';

export class RedditHomePage {
  readonly page: Page;
  readonly searchButton: Locator;
  readonly searchInput: Locator;
  readonly logo: Locator;
  readonly loginButton: Locator;
  readonly popularFeed: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchButton = page.locator('[data-testid="search-icon"], [aria-label*="Search"], input[placeholder*="Search"]').first();
    this.searchInput = page.locator('input[placeholder*="Search"], input[name="q"]').first();
    this.logo = page.locator('[data-testid="reddit-logo"], a[href="/"], img[alt*="Reddit"]').first();
    this.loginButton = page.locator('text=Log In, a[href*="login"], button:has-text("Log In")').first();
    this.popularFeed = page.locator('[data-testid="popular-feed"], .Post, [data-click-id="background"]').first();
  }

  async navigateToHomePage(): Promise<void> {
    await this.page.goto('/');
  }

  async waitForPageLoad(): Promise<void> {
    // Wait for the main content to be visible
    await this.page.waitForLoadState('networkidle');
    
    // Wait for either the logo or popular feed to be visible
    try {
      await Promise.race([
        this.logo.waitFor({ state: 'visible', timeout: 10000 }),
        this.popularFeed.waitFor({ state: 'visible', timeout: 10000 })
      ]);
    } catch {
      // Fallback: wait for any Reddit-specific element
      await this.page.waitForSelector('body', { timeout: 15000 });
    }
  }

  async clickSearchButton(): Promise<void> {
    await this.searchButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.searchButton.click();
  }

  async isSearchInputVisible(): Promise<boolean> {
    try {
      await this.searchInput.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async searchFor(query: string): Promise<void> {
    await this.clickSearchButton();
    
    // Wait for search input to be visible and interactable
    await this.searchInput.waitFor({ state: 'visible', timeout: 5000 });
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  async isLogoVisible(): Promise<boolean> {
    try {
      await this.logo.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async getPageUrl(): Promise<string> {
    return this.page.url();
  }
}