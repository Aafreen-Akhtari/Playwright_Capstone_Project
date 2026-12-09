
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly productNames: Locator;
  readonly removeButtons: Locator;
  readonly emptyCartMessage: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productNames = page.locator('#cart_info_table .cart_description h4 a');
    this.removeButtons = page.locator('.cart_quantity_delete');
    this.emptyCartMessage = page.locator('#empty_cart');
   this.proceedToCheckoutButton = page.locator('a.check_out');
  }

  async goto() {
    await this.open('/view_cart');
  }

  async removeFirstProduct() {
    await this.removeButtons.first().click();
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }
}
