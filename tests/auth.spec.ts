// tests/auth.spec.ts  - Registration, Login, Logout
import { test, expect } from '../fixtures/baseFixtures';
import users from '../testdata/users.json';

test.describe('Authentication', () => {

  test('new user can register, logout and login again', async ({ homePage, loginPage, loggedInUser }) => {
    
    await expect(homePage.loggedInLabel).toContainText(loggedInUser.name);

    await homePage.logout();
    await expect(loginPage.loginHeading).toBeVisible(); // back on login page

    await loginPage.login(loggedInUser.email, loggedInUser.password);
    await expect(homePage.loggedInLabel).toContainText(loggedInUser.name);
  });

  // TEST 2: DATA DRIVEN - this loop creates one test per row in users.json -> invalidLogins
  for (const data of users.invalidLogins) {
    test(`login fails for ${data.description}`, async ({ homePage, loginPage }) => {
      await homePage.goto();
      await homePage.clickSignupLogin();
       await expect(loginPage.loginHeading).toBeVisible();
      await loginPage.login(data.email, data.password);
      await expect(loginPage.loginError).toBeVisible();
    });
  }
});
