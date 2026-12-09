# Playwright Capstone – Enterprise E-Commerce Automation Framework

Application under test: https://automationexercise.com/
Stack: Playwright + TypeScript

## 1. Setup (one time)
```bash
npm install
npx playwright install      
```

## 2. Run tests
| Goal | Command |
|---|---|
| All tests, all 3 browsers | `npm test` |
| Chromium only (fastest) | `npm run test:chromium` |
| Watch the browser | `npm run test:headed` |
| Interactive UI mode | `npm run test:ui` |
| Create visual baselines (first time) | `npm run visual:update` |
| Open the HTML report | `npm run report` |

Change the website address without editing code: `BASE_URL=https://other-site.com npm test`

## 3. Folder structure
```
config/      env.ts – environment settings (base URL)
fixtures/    baseFixtures.ts – custom fixtures (page objects, ad blocking, logged-in user)
pages/       Page Objects – one class per page (locators + actions)
tests/       *.spec.ts – the test cases
testdata/    JSON data (users, products, payment, contact) – no data inside test code
utils/       helpers.ts – reusable functions (unique email generator)
reports/     HTML report, JSON report, screenshots, videos, traces (created on run)
docs/        presentation outline
```

## 4. Test coverage
| File | What it checks | Requirement covered |
|---|---|---|
| auth.spec.ts | Register, logout, login; invalid logins (data driven) | Registration / Login / Logout, Data-driven |
| search.spec.ts | Search for 3 words from products.json | Product search, Data-driven |
| cart.spec.ts | Add product, remove product | Cart |
| checkout.spec.ts | Full order: cart → address → payment → "Order Placed" | Checkout, Order validation |
| contact.spec.ts | Valid submit + file upload; empty form blocked | Contact Us |
| mocking.spec.ts | Fake API response; blocked images | Network interception/mocking |
| accessibility.spec.ts | axe-core scan of Home and Login | Accessibility |
| visual.spec.ts | Logo screenshot comparison | Visual regression |

## 5. Design decisions (use these in your presentation)
**Page Object Model** – every page is a class. If a locator changes, we fix it in ONE file, not in every test. Page objects contain no `expect()`; assertions stay in tests so a test reads like a story.

**Fixtures** – fixtures prepare things for tests. Tests ask for `homePage` or `loggedInUser` by name instead of creating objects. `loggedInUser` registers a fresh account, hands it to the test, and deletes it afterwards (clean test data, tests independent of each other so they can run in parallel).

**Locator strategy** (best to worst):
1. `getByRole` – how a real user sees the page (links, buttons, headings); also encourages accessible pages.
2. `getByTestId` – the site has `data-qa` attributes; we set `testIdAttribute: 'data-qa'` in config.
3. CSS ids/classes – only when nothing better exists (e.g. `#cart_info_table`).
We avoid XPath and long fragile CSS chains.

**Test data separation** – all inputs live in `testdata/*.json`. The unique email comes from `utils/helpers.ts`.

**Network interception** – `blockAds` (an auto fixture) aborts ad-server requests for every test; `mocking.spec.ts` shows how to return fake API data.

**Cross-browser** – `projects` in `playwright.config.ts` runs everything on Chromium, Firefox and WebKit.

**Reporting** – HTML report (`reports/html-report`), JSON (`reports/results.json`), plus screenshot, video and trace for each FAILED test.

## 6. Debugging a failure
1. Run `npm run report` and open the failed test.
2. Look at the error message and the screenshot/video.
3. Open the **trace** (button in the report) – the Trace Viewer shows every step, DOM snapshot, network calls and console logs.
4. Or open directly: `npx playwright show-trace reports/test-results/<folder>/trace.zip`
5. Re-run one test visually: `npx playwright test tests/cart.spec.ts --headed --debug`
6. Generate locators with `npx playwright codegen https://automationexercise.com`

## 8. Known notes
- The site has ads/popups that can vary by region; `blockAds` handles most of them.
- Visual tests need baselines per browser/OS. Create them with `npm run visual:update` and commit the `*-snapshots` folder.
- Accessibility test fails only on *critical* issues. Tighten it in `accessibility.spec.ts`.
- The site is a public demo shared by many people; occasional slowness is normal.
