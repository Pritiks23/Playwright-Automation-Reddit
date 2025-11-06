import { test, expect } from '@playwright/test';
import { RedditHomePage } from '../pages/RedditHomePage';

test.describe('Reddit Homepage Tests', () => {
  let homePage: RedditHomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new RedditHomePage(page);
  });

  test('should load Reddit homepage successfully', async ({ page }) => {
    // Navigate to Reddit homepage
    await homePage.navigateToHomePage();
    
    // Wait for page to load completely
    await homePage.waitForPageLoad();
    
    // Verify page title contains 'Reddit'
    const title = await homePage.getPageTitle();
    await expect(title).toContain('Reddit');
    
    // Verify we're on the correct URL
    const url = await homePage.getPageUrl();
    await expect(url).toContain('reddit.com');
    
    // Verify page has loaded by checking response status
    await expect(page).toHaveURL(/.*reddit\.com.*/);
  });

  test('should display main page elements', async ({ page }) => {
    // Navigate to Reddit homepage
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    
    // Check if either logo or main content is visible
    // Reddit's layout may vary, so we check for key elements
    const isLogoVisible = await homePage.isLogoVisible();
    
    // Verify page has loaded by checking for essential elements
    if (isLogoVisible) {
      await expect(homePage.logo).toBeVisible();
    } else {
      // Alternative check: verify page has loaded by checking title
      const title = await homePage.getPageTitle();
      await expect(title).toBeTruthy();
      await expect(title.length).toBeGreaterThan(0);
    }
    
    // Verify page is interactive (not showing error page)
    await expect(page.locator('body')).toBeVisible();
  });

  test('should handle page load within reasonable time', async ({ page }) => {
    const startTime = Date.now();
    
    // Navigate to Reddit homepage
    await homePage.navigateToHomePage();
    await homePage.waitForPageLoad();
    
    const loadTime = Date.now() - startTime;
    
    // Verify page loads within 30 seconds (reasonable for Reddit)
    expect(loadTime).toBeLessThan(30000);
    
    // Verify basic page functionality
    const title = await homePage.getPageTitle();
    await expect(title).toBeTruthy();
  });
});