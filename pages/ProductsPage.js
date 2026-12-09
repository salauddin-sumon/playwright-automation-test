class ProductsPage {
    constructor(page) {
        this.page = page;

        // Product navigation
        this.productsLink = page.getByRole('link', { name: 'Products' });

        // Search elements
        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');

        // Search results
        this.searchResults = page.locator('.productinfo');
        this.viewProductLink = page.getByRole('link', { name: 'View Product' }).first();

        this.addToCartButton = page.locator('.productinfo').first().getByText('Add to cart');
        this.viewCartLink = page.getByRole('link', { name: 'View Cart' });

        this.firstProductViewLink = page.getByRole('link', { name: 'View Product' }).first();
        this.quantityInput = page.locator('#quantity');
        this.addToCartDetailButton = page.getByRole('button', { name: 'Add to cart' });

        this.removeProductButton = page.locator('.cart_quantity_delete');
    }

    async openProductsPage() {
        await this.page.goto('/');
        await this.productsLink.click();
    }

    async searchProduct(productName) {
        await this.searchInput.waitFor({ state: 'visible' });
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async openProductDetails() {
        await this.viewProductLink.click();
    }

    async addProductToCart() {
    await this.addToCartButton.click();
    await this.viewCartLink.click();
}

    async openFirstProductDetails() {
        await this.firstProductViewLink.click();
    }

    async addProductWithQuantity(quantity) {
        await this.quantityInput.fill(String(quantity));
        await this.addToCartDetailButton.click();
        await this.viewCartLink.click();
    }

    async removeProductFromCart() {
        await this.removeProductButton.click();
    }
}

module.exports = ProductsPage;