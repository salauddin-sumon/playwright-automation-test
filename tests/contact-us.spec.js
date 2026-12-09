
const { test, expect } = require('@playwright/test');
const ContactUsPage = require('../pages/ContactUsPage');

test('TC_CONTACT_001 - Verify Contact Us page opens', async ({ page }) => {
    const contactUsPage = new ContactUsPage(page);

    await contactUsPage.openContactUsPage();

    await expect(page).toHaveURL(/contact_us/);
    await expect(contactUsPage.nameInput).toBeVisible();
    await expect(contactUsPage.emailInput).toBeVisible();
    await expect(contactUsPage.subjectInput).toBeVisible();
    await expect(contactUsPage.messageInput).toBeVisible();
});

test('TC_CONTACT_002 - Verify successful contact form submission', async ({ page }) => {
    const contactUsPage = new ContactUsPage(page);

    await contactUsPage.openContactUsPage();

    await contactUsPage.fillContactForm({
        name: 'Test User',
        email: 'testuser@gmail.com',
        subject: 'Website Testing',
        message: 'This is a test message for contact form validation.'
    });

    const responsePromise = page.waitForResponse(response =>
        response.url() === 'https://automationexercise.com/contact_us' &&
        response.request().method() === 'POST'
    );

    await contactUsPage.submitContactForm();

    const response = await responsePromise;

    expect(response.status()).toBe(200);

    const responseBody = await response.text();

    expect(responseBody).toContain(
        'Success! Your details have been submitted successfully.'
    );

    expect(responseBody).toContain('alert-success');
});
