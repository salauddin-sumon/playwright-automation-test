class CartPage {
    constructor(page) {
        this.page = page;

        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.cartItems = page.locator('#cart_info tbody tr');
        this.emptyCartMessage = page.getByText('Cart is empty!');

        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });

        this.checkoutButton = page.locator('a.check_out');
    }

    async openCartPage() {
        await this.cartLink.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

module.exports = CartPage;