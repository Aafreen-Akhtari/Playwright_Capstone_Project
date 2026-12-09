
import { test, expect } from '../fixtures/baseFixtures';
import products from '../testdata/products.json';

test.describe('Product search', () => {
  
  for (const term of products.searchTerms) {
    test(`searching "${term}" shows results`, async ({ productsPage }) => {
      await productsPage.goto();
      await productsPage.search(term);

      await expect(productsPage.searchedProductsHeading).toBeVisible();
    
      await expect(productsPage.productCards).not.toHaveCount(0);
    });
  }
});
