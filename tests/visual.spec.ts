
import { test, expect } from '../fixtures/baseFixtures';

test('home page logo looks the same as the baseline', async ({ homePage }) => {
  await homePage.goto();

  await expect(homePage.logo).toHaveScreenshot('home-logo.png', {
    maxDiffPixelRatio: 0.02,
  });
});
