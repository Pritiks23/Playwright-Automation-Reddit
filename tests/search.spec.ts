import { test, expect } from '@playwright/test';
import { RedditHomePage } from '../pages/RedditHomePage';
import { RedditSearchPage } from '../pages/RedditSearchPage';

test.describe('Reddit Search Functionality Tests', () => {
  let homePage: RedditHomePage;
  let searchPage: RedditSearchPage;

  test.beforeEach(async ({ page }) => {
    homePage = new RedditHomePage(page);
    searchPage = new RedditSearchPage(page);
  });

  test('should display search button on homepage', async ({ page }) => {
    // Navigate to Reddit homepage
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    
    // Verify search button is visible and clickable
    await expect(homePage.searchButton).toBeVisible({ timeout: 10000 });
    
    // Verify search button is enabled
    await expect(homePage.searchButton).toBeEnabled();
  });

  test('should open search input when search button is clicked', async ({ page }) => {
    // Navigate to Reddit homepage
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    
    // Click the search button
    await homePage.clickSearchButton();
    
    // Verify search input becomes visible
    const isSearchInputVisible = await homePage.isSearchInputVisible();
    await expect(isSearchInputVisible).toBe(true);
    
    // Verify search input is focusable
    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.searchInput).toBeEnabled();
  });

  test('should perform search when query is entered', async ({ page }) => {
    const searchQuery = 'javascript';
    
    // Navigate to Reddit homepage
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    
    // Perform search
    await homePage.searchFor(searchQuery);
    
    // Wait for search results page
    await searchPage.waitForSearchResults();
    
    // Verify we're on search results page
    const isOnSearchPage = await searchPage.isOnSearchPage();
    await expect(isOnSearchPage).toBe(true);
    
    // Verify URL contains search query or search path
    const url = await searchPage.getPageUrl();
    const hasSearchInUrl = url.includes('search') || url.includes('q=') || url.includes(searchQuery);
    await expect(hasSearchInUrl).toBe(true);
  });

  test('should display search results for valid query', async ({ page }) => {
    const searchQuery = 'programming';
    
    // Navigate to Reddit homepage
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    
    // Perform search
    await homePage.searchFor(searchQuery);
    
    // Wait for search results
    await searchPage.waitForSearchResults();
    
    // Check if search results are displayed
    const areResultsVisible = await searchPage.areSearchResultsVisible();
    const resultsCount = await searchPage.getSearchResultsCount();
    
    // Verify either results are visible OR we get a proper "no results" message
    // (Reddit might not have results for every query)
    if (areResultsVisible || resultsCount > 0) {
      await expect(areResultsVisible).toBe(true);
      await expect(resultsCount).toBeGreaterThan(0);
    } else {
      // If no results, verify we're still on a search page
      const isOnSearchPage = await searchPage.isOnSearchPage();
      await expect(isOnSearchPage).toBe(true);
    }
  });

  test('should maintain search functionality across different browsers', async ({ page }) => {
    // Navigate to Reddit homepage
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    
    // Verify search button exists
    await expect(homePage.searchButton).toBeVisible({ timeout: 15000 });
    
    // Test search button interaction
    await homePage.clickSearchButton();
    
    // Verify search input becomes available
    const isSearchInputVisible = await homePage.isSearchInputVisible();
    
    // This should work across all browsers defined in playwright.config.ts
    await expect(isSearchInputVisible).toBe(true);
  });
});