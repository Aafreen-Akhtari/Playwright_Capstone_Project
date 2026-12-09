// pages/CheckoutPage.ts
// Page Object for /checkout (review order) AND /payment (card details) AND the success page.
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

// The shape of the card data stored in testdata/payment.json
export type PaymentData = {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
};

export class CheckoutPage extends BasePage {
  readonly deliveryAddress: Locator;
  readonly commentBox: Locator;
  readonly placeOrderButton: Locator;
  readonly orderPlacedMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.deliveryAddress = page.locator('#address_delivery');
    this.commentBox = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
    this.orderPlacedMessage = page.getByTestId('order-placed');
  }

  async addCommentAndPlaceOrder(comment: string) {
    await this.commentBox.fill(comment);
    await this.placeOrderButton.click();
  }

  async payAndConfirm(card: PaymentData) {
    await this.page.getByTestId('name-on-card').fill(card.nameOnCard);
    await this.page.getByTestId('card-number').fill(card.cardNumber);
    await this.page.getByTestId('cvc').fill(card.cvc);
    await this.page.getByTestId('expiry-month').fill(card.expiryMonth);
    await this.page.getByTestId('expiry-year').fill(card.expiryYear);
    await this.page.getByTestId('pay-button').click();
  }
}
