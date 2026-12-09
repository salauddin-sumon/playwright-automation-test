class CheckoutPage {
    constructor(page) {
        this.page = page;

        this.deliveryAddress = page.locator('#address_delivery');
        this.billingAddress = page.locator('#address_invoice');
        this.reviewOrder = page.locator('#cart_info');
        this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });

        this.nameOnCard = page.locator('[data-qa="name-on-card"]');
        this.cardNumber = page.locator('[data-qa="card-number"]');
        this.cvc = page.locator('[data-qa="cvc"]');
        this.expiryMonth = page.locator('[data-qa="expiry-month"]');
        this.expiryYear = page.locator('[data-qa="expiry-year"]');
        this.payButton = page.locator('[data-qa="pay-button"]');

        this.orderConfirmation = page.getByText('Congratulations! Your order has been confirmed!');
    }

    async verifyCheckoutDetails() {
        await this.deliveryAddress.waitFor({ state: 'visible' });
        await this.billingAddress.waitFor({ state: 'visible' });
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }

    async enterPaymentDetails(payment) {
        await this.nameOnCard.fill(payment.name);
        await this.cardNumber.fill(payment.cardNumber);
        await this.cvc.fill(payment.cvc);
        await this.expiryMonth.fill(payment.expiryMonth);
        await this.expiryYear.fill(payment.expiryYear);
    }

    async confirmPayment() {
        await this.payButton.click();
    }

    async verifyOrderConfirmation() {
        await this.orderConfirmation.waitFor({ state: 'visible' });
    }
}

module.exports = CheckoutPage;