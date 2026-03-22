# Playwright TypeScript Automation Framework

A comprehensive, production-ready automation testing framework built with Playwright and TypeScript.

## 🎯 Features

- ✅ **Page Object Model (POM)** - Scalable and maintainable structure
- ✅ **TypeScript** - Strong typing and IDE autocomplete support
- ✅ **Custom Fixtures** - Reusable test setup and teardown
- ✅ **Multiple Browsers** - Chrome, Firefox, WebKit, Mobile support
- ✅ **Parallel Execution** - Run tests concurrently for speed
- ✅ **Comprehensive Logging** - Structured logging system
- ✅ **Test Data Management** - Externalized test data
- ✅ **API Testing** - Built-in API testing support (Axios integration)
- ✅ **CI/CD Ready** - GitHub Actions integration
- ✅ **Screenshots & Videos** - Automatic capture on failure
- ✅ **HTML Reports** - Detailed test reports with Allure
- ✅ **Helper Utilities** - Retry, delay, element validation
- ✅ **Best Practices** - POM, DRY, test isolation

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git for version control

### Setup Instructions

```bash
# Step 1: Clone the repository
git clone <repository-url>
cd playwright-typescript-framework

# Step 2: Install dependencies
npm install

# Step 3: Install Playwright browsers
npx playwright install

# Step 4: Copy environment file
cp .env.example .env

# Step 5: Update .env with your credentials and URLs
# Edit .env file with your test credentials and base URL
```

## 🚀 Running Tests

```bash
# Run all tests
npm test

# Run tests in UI mode (interactive mode)
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run tests with browser visible
npm run test:headed

# Run specific browser
npm run test:chrome      # Chromium only
npm run test:firefox     # Firefox only
npm run test:webkit      # Safari only
npm run test:mobile      # Mobile Chrome

# Run tests in parallel (4 workers)
npm run test:parallel

# Run tests sequentially (1 worker)
npm run test:serial

# Watch mode (re-run on file changes)
npm run test:watch

# Run specific test file
npx playwright test tests/ui/auth.spec.ts

# Run tests matching a pattern
npx playwright test --grep "login"

# Run tests with specific project
npx playwright test --project=chromium
```

## 📊 Reports

```bash
# View HTML report
npm run report

# Tests generate reports in:
# - playwright-report/        (HTML)
# - test-results/results.json (JSON)
# - test-results/junit.xml    (JUnit)
```

## 🏗️ Project Structure

```
playwright-typescript-framework/
├── tests/
│   ├── ui/
│   │   ├── auth.spec.ts          # Authentication tests
│   │   └── dashboard.spec.ts     # Dashboard tests
│   └── api/
│       └── api.spec.ts           # API tests
├── pages/
│   ├── basePage.ts               # Base page with common methods
│   ├── loginPage.ts              # Login page object
│   └── dashboardPage.ts          # Dashboard page object
├── fixtures/
│   └── userFixtures.ts           # Custom test fixtures
├── utils/
│   ├── logger.ts                 # Logging utility
│   └── helpers.ts                # Helper functions
├── test-data/
│   └── testData.json             # Test data (users, products, etc.)
├── screenshots/                  # Screenshots on failure
├── videos/                       # Videos on failure
├── test-results/                 # Test results
├── playwright-report/            # HTML reports
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies
├── .env.example                  # Example environment variables
├── .env                          # Environment variables (local)
├── .eslintrc.json               # ESLint configuration
├── .prettierrc.json             # Prettier configuration
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

## 📝 Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '../../fixtures/userFixtures';

test.describe('Feature Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
  });

  test('TC-001: should perform action', async ({ loginPage, page }) => {
    await test.step('Step 1: Navigate to page', async () => {
      await loginPage.navigateToLogin();
    });

    await test.step('Step 2: Perform action', async () => {
      await loginPage.enterEmail('test@example.com');
    });

    await test.step('Step 3: Assert result', async () => {
      expect(await loginPage.isVisible()).toBeTruthy();
    });
  });
});
```

### Using Page Objects

```typescript
export class MyPage extends BasePage {
  private myElement = this.page.locator('[data-testid="my-element"]');

  async clickElement(): Promise<void> {
    await this.click(this.myElement);
  }

  async getElementText(): Promise<string> {
    return await this.getText(this.myElement);
  }
}
```

### Using Fixtures

```typescript
test('should test authenticated flow', async ({ authenticatedPage, dashboardPage }) => {
  // User is already logged in via authenticatedPage fixture
  await dashboardPage.navigateToDashboard();
  // ... test logic
});
```

### Using Helper Functions

```typescript
import { TestHelpers } from '../../utils/helpers';

test('should use helper functions', async ({ page }) => {
  // Retry mechanism
  await TestHelpers.retry(async () => {
    await page.click('button');
  }, 3, 1000);

  // Generate test data
  const email = TestHelpers.generateRandomEmail();

  // Delay execution
  await TestHelpers.delay(2000);

  // Get all text values
  const texts = await TestHelpers.getAllTextValues(page, '.item');
});
```

## 🔒 Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Application URLs
BASE_URL=https://example.com
API_BASE_URL=https://api.example.com

# Browser Configuration
BROWSER=chromium
HEADLESS=true

# Logging
LOG_LEVEL=info

# Test User Credentials
TEST_USER_EMAIL=testuser@example.com
TEST_USER_PASSWORD=password123
TEST_USER_NAME=Test User

# Environment
ENVIRONMENT=staging

# API Configuration
API_TIMEOUT=30000

# Parallel Execution
WORKERS=4
```

## 🔗 CI/CD Integration

### GitHub Actions

Create `.github/workflows/tests.yml`:

```yaml
name: Playwright Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    strategy:
      matrix:
        browser: [chromium, firefox, webkit]
    steps:
      - uses: actions/checkout@v3

      - name: Set up Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install

      - name: Install Playwright browsers
        run: npx playwright install --with-deps

      - name: Run tests
        run: npm test
        env:
          BASE_URL: https://staging.example.com
          TEST_USER_EMAIL: ${{ secrets.TEST_USER_EMAIL }}
          TEST_USER_PASSWORD: ${{ secrets.TEST_USER_PASSWORD }}

      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

## 🛠️ Available Utilities

### Logger
```typescript
logger.info('Information message');
logger.warn('Warning message');
logger.error('Error message');
logger.debug('Debug message');
```

### TestHelpers
- `waitForAPIResponse()` - Wait for API responses
- `makeAPIRequest()` - Make API calls
- `uploadFile()` - Upload files
- `getAllTextValues()` - Get multiple element texts
- `generateRandomEmail()` - Generate test data
- `generateRandomString()` - Generate random strings
- `generateRandomNumber()` - Generate random numbers
- `delay()` - Delay execution
- `retry()` - Retry mechanism
- `getElementCount()` - Count elements
- `elementExists()` - Check element existence
- `setLocalStorage()` / `getLocalStorage()` / `clearLocalStorage()` - Storage management
- `executeScript()` - Execute JavaScript

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## ✅ Test Cases Included

### Authentication Tests (auth.spec.ts)
- TC-001: Display login page with required fields
- TC-002: Login successfully with valid credentials
- TC-003: Display error with invalid email
- TC-004: Display error with incorrect password
- TC-005: Validate empty email field
- TC-006: Validate empty password field
- TC-007: Login with remember me option

### Dashboard Tests (dashboard.spec.ts)
- TC-008: Display dashboard after login
- TC-009: Logout successfully
- TC-010: Display user name on dashboard
- TC-011: Navigate to profile
- TC-012: Navigate to settings

### API Tests (api.spec.ts)
- API-001: Fetch users via API
- API-002: Fetch user by ID
- API-003: Create new user
- API-004: Update user
- API-005: Delete user
- API-006: Handle API errors
- API-007: Handle authentication errors

## 🎨 Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format

# Check TypeScript
npm run build

# Clean build artifacts
npm run clean
```

## 👥 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this framework for your projects

## 🤝 Support

For issues, questions, or suggestions:
1. Check existing issues
2. Create a new issue with detailed description
3. Include test logs and screenshots

---

**Happy Testing! 🚀**