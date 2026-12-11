
import path from 'path';
import { test, expect } from '../fixtures/baseFixtures';
import contact from '../testdata/contact.json';

test.describe('Contact Us form', () => {
  test('submits successfully with valid data and a file', async ({ contactUsPage }) => {
    await contactUsPage.goto();
    await contactUsPage.fillForm(contact);
    await contactUsPage.uploadFile(path.join(__dirname, '../testdata/sample-upload.txt'));
    await contactUsPage.submit();

    await expect(contactUsPage.successMessage).toContainText('Success! Your details have been submitted successfully.');
  });

  test('does not submit when required fields are empty', async ({ contactUsPage, page }) => {
    await contactUsPage.goto();
    await contactUsPage.submitButton.click(); 

   
    await expect(page.locator('[data-qa="name"]:invalid')).toBeHidden();
    await expect(contactUsPage.successMessage).toBeHidden();
  });
});
