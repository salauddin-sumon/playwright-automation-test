
class ContactUsPage {
    constructor(page) {
        this.page = page;

        this.contactUsLink = page.getByRole('link', { name: 'Contact us' });

        this.nameInput = page.locator('[data-qa="name"]');
        this.emailInput = page.locator('[data-qa="email"]');
        this.subjectInput = page.locator('[data-qa="subject"]');
        this.messageInput = page.locator('[data-qa="message"]');
        this.submitButton = page.locator('[data-qa="submit-button"]');

        this.successMessage = page.locator('.status.alert.alert-success');
        this.uploadFile = page.locator('input[name="upload_file"]');
    }

    async openContactUsPage() {
        await this.page.goto('/');
        await this.contactUsLink.click();
    }

    async fillContactForm(contact) {
        await this.nameInput.fill(contact.name);
        await this.emailInput.fill(contact.email);
        await this.subjectInput.fill(contact.subject);
        await this.messageInput.fill(contact.message);
    }

    async submitContactForm() {
        await this.submitButton.click();
    }

    async uploadAttachment(filePath) {
        await this.uploadFile.setInputFiles(filePath);
    }
}

module.exports = ContactUsPage;
