import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import { UserData } from "../utils/helpers";

export class SignupPage extends BasePage {
  readonly accountCreatedMessage: Locator;
  readonly accountDeletedMessage: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.accountCreatedMessage = page.getByTestId("account-created");
    this.accountDeletedMessage = page.getByTestId("account-deleted");
    this.continueButton = page.getByTestId("continue-button");
  }

  async fillAccountDetails(user: UserData) {
    await this.page.locator("#id_gender1").check();
    await this.page.getByTestId("password").fill(user.password);

    await this.page.getByTestId("days").selectOption(user.birthDay);
    await this.page
      .getByTestId("months")
      .selectOption({ label: user.birthMonth });
    await this.page.getByTestId("years").selectOption(user.birthYear);
    await this.page.getByTestId("first_name").fill(user.firstName);
    await this.page.getByTestId("last_name").fill(user.lastName);
    await this.page.getByTestId("company").fill(user.company);
    await this.page.getByTestId("address").fill(user.address);
    await this.page.getByTestId("address2").fill(user.address2);
    await this.page.getByTestId("country").selectOption(user.country);
    await this.page.getByTestId("state").fill(user.state);
    await this.page.getByTestId("city").fill(user.city);
    await this.page.getByTestId("zipcode").fill(user.zipcode);
    await this.page.getByTestId("mobile_number").fill(user.mobile);
    await this.page.getByTestId("create-account").click();
  }

  async clickContinue() {
    await this.continueButton.click();
  }
}
