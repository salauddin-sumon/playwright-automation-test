class SubscriptionPage {
    constructor(page) {
        this.page = page;

        this.subscriptionHeading = page.getByRole('heading', { name: 'Subscription' });
        this.emailInput = page.locator('#susbscribe_email');
        this.subscribeButton = page.locator('#subscribe');
        this.successMessage = page.locator('.alert-success');
    }

    async openSubscriptionSection() {
        await this.page.goto('/');
        await this.subscriptionHeading.scrollIntoViewIfNeeded();
    }

    async subscribe(email) {
        await this.emailInput.fill(email);
        await this.subscribeButton.click();
    }
}

module.exports = SubscriptionPage;