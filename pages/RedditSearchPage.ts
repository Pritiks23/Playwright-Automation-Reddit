import { Page, Locator } from '@playwright/test';

export class RedditSearchPage {
  readonly page: Page;
  readonly searchResults: Locator;
  readonly searchInput: Locator;
  readonly sortOptions: Locator;
  readonly noResults: Locator;
  readonly resultsPosts: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('input[placeholder*="Search"], input[name="q"]').first();
    this.searchResults = page.locator('[data-testid="search-results"], .search-results, .SearchResults').first();
    this.sortOptions = page.locator('[data-testid="sort-menu"], .SortMenu, select[name="sort"]').first();
    this.noResults = page.locator('text=No results, .no-results, .NoResults').first();
    this.resultsPosts = page.locator('[data-testid="post"], .Post, [data-click-id="background"]');
  }

  async waitForSearchResults(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    
    // Wait for either results or no results message
    try {
      await Promise.race([
        this.searchResults.waitFor({ state: 'visible', timeout: 10000 }),
        this.resultsPosts.first().waitFor({ state: 'visible', timeout: 10000 }),
        this.noResults.waitFor({ state: 'visible', timeout: 10000 })
      ]);
    } catch {
      // Fallback: just wait for page load
      await this.page.waitForTimeout(3000);
    }
  }

  async getSearchResultsCount(): Promise<number> {
    await this.waitForSearchResults();
    return await this.resultsPosts.count();
  }

  async areSearchResultsVisible(): Promise<boolean> {
    try {
      await this.searchResults.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      // Check if individual posts are visible
      try {
        await this.resultsPosts.first().waitFor({ state: 'visible', timeout: 5000 });
        return true;
      } catch {
        return false;
      }
    }
  }

  async isNoResultsMessageVisible(): Promise<boolean> {
    try {
      await this.noResults.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getCurrentSearchQuery(): Promise<string> {
    return await this.searchInput.inputValue();
  }

  async getPageUrl(): Promise<string> {
    return this.page.url();
  }

  async isOnSearchPage(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/search') || url.includes('q=');
  }
}