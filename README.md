# Reddit Playwright Test Suite
<img width="913" height="787" alt="Screen Shot 2025-11-06 at 11 13 56 AM" src="https://github.com/user-attachments/assets/e715f0e6-7661-4105-8a21-3d60a85eec22" />

A comprehensive Playwright TypeScript test suite for testing Reddit.com functionality. This project implements the Page Object Model pattern and provides robust end-to-end tests for Reddit's homepage and search features.

## 🚀 Features

- **TypeScript**: Full type safety and IntelliSense support
- **Page Object Model**: Clean, maintainable test architecture
- **Cross-browser Testing**: Support for Chromium, Firefox, and WebKit
- **Comprehensive Coverage**: Homepage loading and search functionality tests
- **Robust Selectors**: Multiple fallback strategies for element location
- **Test Reports**: HTML reports with screenshots and videos on failure

## 📁 Project Structure

```
/
├── .github/
│   └── copilot-instructions.md    # Project documentation
├── pages/
│   ├── RedditHomePage.ts          # Homepage page object
│   └── RedditSearchPage.ts        # Search page object
├── tests/
│   ├── homepage.spec.ts           # Homepage tests
│   └── search.spec.ts             # Search functionality tests
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json                   # Dependencies and scripts
```

## 🛠 Setup Instructions

### Prerequisites

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

### Installation

1. **Clone/Navigate to the project directory**
   ```bash
   cd /path/to/your/project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

## 🧪 Running Tests

### Basic Test Execution

```bash
# Run all tests
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests with debug mode
npm run test:debug

# Run tests with UI mode
npm run test:ui
```

### Specific Test Files

```bash
# Run only homepage tests
npx playwright test homepage.spec.ts

# Run only search tests
npx playwright test search.spec.ts

# Run tests in specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Advanced Options

```bash
# Run tests with specific grep pattern
npx playwright test --grep "homepage"

# Run tests with maximum failures
npx playwright test --max-failures=5

# Run tests with specific timeout
npx playwright test --timeout=60000
```

## 📊 Test Reports

After running tests, view the HTML report:

```bash
npm run test:report
```

This opens an interactive HTML report showing:
- Test results and status
- Screenshots on failure
- Video recordings (on failure)
- Test execution timeline
- Error details and stack traces

## 🎯 Test Scenarios

### Homepage Tests (`homepage.spec.ts`)

1. **Load Homepage Successfully**
   - Navigates to Reddit homepage
   - Verifies page title contains "Reddit"
   - Confirms correct URL
   - Validates page response

2. **Display Main Page Elements**
   - Checks for Reddit logo visibility
   - Verifies essential page elements
   - Ensures page interactivity

3. **Page Load Performance**
   - Measures page load time
   - Ensures load time is under 30 seconds
   - Validates basic functionality

### Search Tests (`search.spec.ts`)

1. **Search Button Visibility**
   - Verifies search button is visible
   - Confirms button is enabled and clickable

2. **Search Input Interaction**
   - Tests search button click functionality
   - Verifies search input appears
   - Validates input field accessibility

3. **Search Query Execution**
   - Performs actual search with query
   - Verifies navigation to search results
   - Confirms URL contains search parameters

4. **Search Results Display**
   - Tests search results visibility
   - Handles both results and no-results scenarios
   - Validates search functionality

5. **Cross-browser Compatibility**
   - Ensures search works across all browsers
   - Tests consistent behavior

## 🔧 Configuration

### Playwright Configuration (`playwright.config.ts`)

Key settings:
- **Base URL**: `https://www.reddit.com`
- **Browsers**: Chromium, Firefox, WebKit
- **Retries**: 2 on CI, 0 locally
- **Reporters**: HTML reporter
- **Screenshots**: On failure only
- **Videos**: On failure only
- **Traces**: On first retry

### TypeScript Configuration (`tsconfig.json`)

Configured for:
- ES Next target
- Node.js module resolution
- Strict type checking
- Playwright test types

## 🧩 Page Object Model

### RedditHomePage
- `navigateToHomePage()`: Navigate to homepage
- `waitForPageLoad()`: Wait for page to fully load
- `clickSearchButton()`: Click search button
- `searchFor(query)`: Perform search operation
- `isLogoVisible()`: Check if logo is visible

### RedditSearchPage
- `waitForSearchResults()`: Wait for search results
- `areSearchResultsVisible()`: Check results visibility
- `getSearchResultsCount()`: Count search results
- `isOnSearchPage()`: Verify on search page

## 🛡 Robust Element Selection

The test suite uses multiple selector strategies:
- Data test IDs (preferred)
- ARIA labels for accessibility
- CSS selectors as fallback
- Text-based selectors when needed

Example:
```typescript
this.searchButton = page.locator([
  '[data-testid="search-icon"]',
  '[aria-label*="Search"]', 
  'input[placeholder*="Search"]'
].join(', ')).first();
```

## 🚨 Troubleshooting

### Common Issues

1. **Browser Installation Errors**
   ```bash
   npx playwright install --force
   ```

2. **TypeScript Compilation Errors**
   ```bash
   npx tsc --noEmit
   ```

3. **Test Timeouts**
   - Increase timeout in `playwright.config.ts`
   - Check network connectivity
   - Verify Reddit.com accessibility

4. **Element Not Found Errors**
   - Reddit may change their UI structure
   - Update selectors in page objects
   - Add new fallback selectors

### Debug Mode

For detailed debugging:
```bash
npx playwright test --debug
```

This opens the Playwright Inspector where you can:
- Step through tests
- Inspect elements
- View console logs
- Modify selectors in real-time

## 📝 Contributing

When adding new tests:

1. Follow the Page Object Model pattern
2. Use descriptive test names
3. Add multiple selector strategies
4. Include proper error handling
5. Add comprehensive assertions
6. Update documentation

## 🔄 CI/CD Integration

The test suite is configured for CI/CD with:
- Automatic retries on failure
- Parallel test execution control
- HTML report generation
- Screenshot and video capture

Example GitHub Actions integration:
```yaml
- name: Run Playwright tests
  run: npx playwright test
- name: Upload test results
  uses: actions/upload-artifact@v3
  if: always()
  with:
    name: playwright-report
    path: playwright-report/
```

## 📄 License

MIT License - feel free to use this project as a template for your own Playwright test suites.

---

**Happy Testing! 🎭**
