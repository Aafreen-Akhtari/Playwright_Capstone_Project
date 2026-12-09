import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { createNewUser, UserData } from '../utils/helpers';

type MyFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  contactUsPage: ContactUsPage;
  blockAds: void;
  loggedInUser: UserData;
};

export const test = base.extend<MyFixtures>({

  homePage: async ({ page }, use) => { await use(new HomePage(page)); },
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  signupPage: async ({ page }, use) => { await use(new SignupPage(page)); },
  productsPage: async ({ page }, use) => { await use(new ProductsPage(page)); },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  contactUsPage: async ({ page }, use) => { await use(new ContactUsPage(page)); },


  blockAds: [
    async ({ page }, use) => {
      await page.route(/googlesyndication|doubleclick|googleadservices|adsbygoogle/, (route) => route.abort());
      await page.addLocatorHandler(page.locator('.fc-consent-root'), async () => {
        await page.locator('.fc-cta-consent').click();
      });

      await use();
    },
    { auto: true },
  ],


  loggedInUser: async ({ homePage, loginPage, signupPage }, use) => {
    const user = createNewUser();

   
    await homePage.goto();
    await homePage.clickSignupLogin();
    await loginPage.startSignup(user.name, user.email);
    await signupPage.fillAccountDetails(user);
    await expect(signupPage.accountCreatedMessage).toBeVisible();
    await signupPage.clickContinue();
    await expect(homePage.loggedInLabel).toContainText(user.name);

    await use(user); 
    await homePage.goto();
    if (!(await homePage.loggedInLabel.isVisible())) {

      await homePage.clickSignupLogin();
      await loginPage.login(user.email, user.password);
    }
    await homePage.deleteAccount();
    await expect(signupPage.accountDeletedMessage).toBeVisible();
  },
});

export { expect };
