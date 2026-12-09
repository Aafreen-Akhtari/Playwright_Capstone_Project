
import { test, expect } from '../fixtures/baseFixtures';
import payment from '../testdata/payment.json';

test.describe('Checkout', () => {
  test('logged in user can place an order', async ({
    loggedInUser, productsPage, cartPage, checkoutPage,
  }) => {
    
    await productsPage.goto();
    await productsPage.addProductToCart(0);
    await productsPage.viewCartFromModal();

    await cartPage.proceedToCheckout();
    await expect(checkoutPage.deliveryAddress).toContainText(loggedInUser.address);

    await checkoutPage.addCommentAndPlaceOrder('Please deliver in the evening');
    await checkoutPage.payAndConfirm(payment);


    await expect(checkoutPage.orderPlacedMessage).toBeVisible();
  });
});
