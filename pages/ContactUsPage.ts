
import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ContactUsPage extends BasePage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly fileInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.getByTestId("name");
    this.emailInput = page.getByTestId("email");
    this.subjectInput = page.getByTestId("subject");
    this.messageInput = page.getByTestId("message");
    this.fileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.getByTestId("submit-button");
    this.successMessage = page.locator(".status.alert-success");
  }

  async goto() {
    await this.open("/contact_us");
  }

  async fillForm(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.subjectInput.fill(data.subject);
    await this.messageInput.fill(data.message);
  }

  async uploadFile(filePath: string) {
    await this.fileInput.setInputFiles(filePath); 
  }
  async submit() {
    this.page.once("dialog", (dialog) => dialog.accept());
    await this.submitButton.click();
  }
}
