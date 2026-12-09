const { test, expect } = require('@playwright/test');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');

test('TC_CART_001 - Verify cart page opens', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.openProductsPage();
    await productsPage.addProductToCart();

    await expect(
        cartPage.cartItems
    ).toHaveCount(1);
});

test('TC_CART_002 - Verify product information in cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.openProductsPage();
    await productsPage.addProductToCart();

    await expect(
        page.locator('#cart_info').getByText('Blue Top')
    ).toBeVisible();

    await expect(
        page.locator('.cart_price')
    ).toHaveText('Rs. 500');

    await expect(
        page.locator('.cart_quantity button')
    ).toHaveText('1');
});

test('TC_CART_003 - Verify empty cart message', async ({ page }) => {
    const cartPage = new CartPage(page);

    await page.goto('/view_cart');

    await expect(
        cartPage.emptyCartMessage
    ).toBeVisible();
});

test('TC_CART_004 - Verify checkout button in cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.openProductsPage();
    await productsPage.addProductToCart();

    await expect(
        cartPage.checkoutButton
    ).toBeVisible();
});