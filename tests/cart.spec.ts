import { test, expect } from '../fixtures/baseFixtures';

test.describe('Shopping cart', () => {
  test('add a product to the cart', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    const productName = await productsPage.addProductToCart(0); 
    await productsPage.viewCartFromModal();

    await expect(cartPage.productNames).toHaveText([productName]);
  });

  test('remove a product from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.goto();
    await productsPage.addProductToCart(0);
    
    await productsPage.viewCartFromModal();

    await cartPage.removeFirstProduct();
    await expect(cartPage.emptyCartMessage).toBeVisible(); 
  });
});
