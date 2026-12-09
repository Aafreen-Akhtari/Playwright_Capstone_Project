
import { test, expect } from '../fixtures/baseFixtures';

test.describe('Network mocking', () => {
  test('mock the products API with fake data', async ({ page, homePage }) => {
    await homePage.goto();

    await page.route('**/api/productsList', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ responseCode: 200, products: [{ id: 1, name: 'Mock Product', price: 'Rs. 100' }] }),
      }),
    );

    const data = await page.evaluate(async () => {
      const response = await fetch('/api/productsList');
      return response.json();
    });

    expect(data.products).toHaveLength(1);
    expect(data.products[0].name).toBe('Mock Product');
  });

  test('page still loads when images are blocked', async ({ page, homePage }) => {

    await page.route(/\.(png|jpg|jpeg|gif)$/, (route) => route.abort());

    await homePage.goto();
    await expect(homePage.signupLoginLink).toBeVisible();
  });
});
