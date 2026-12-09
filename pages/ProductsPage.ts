
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly productCards: Locator;
  readonly cartModal: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.getByRole('heading', { name: 'Searched Products' });

    this.productCards = page.locator('.features_items .product-image-wrapper');
   
    this.cartModal = page.locator('#cartModal');
  }

  async goto() {
    await this.open('/products');
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }


  async addProductToCart(index: number): Promise<string> {
    const card = this.productCards.nth(index);
    await card.waitFor({ state: 'visible' }); 
    const name = (await card.locator('.productinfo p').innerText()).trim();
    await card.hover();                             
    await card.locator('.product-overlay .add-to-cart').click();
    await this.cartModal.waitFor({ state: 'visible' });   
    return name;
  }

  async continueShopping() {
    await this.cartModal.getByRole('button', { name: 'Continue Shopping' }).click();
  }

  async viewCartFromModal() {
    await this.cartModal.getByRole('link', { name: 'View Cart' }).click();
  }
}
