const { test, expect } = require('@playwright/test');
const ProductsPage = require('../pages/ProductsPage');

test('TC_PROD_001 - Verify product search', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();

    await productsPage.searchProduct('Blue Top');

    await expect(
        page.getByText('Searched Products')
    ).toBeVisible();

    await expect(
        page.getByText('Blue Top', { exact: true }).first()
    ).toBeVisible();
});

test('TC_PROD_002 - Verify product details page', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();
    await productsPage.openProductDetails();

    await expect(
        page.getByText('Blue Top', { exact: true }).first()
    ).toBeVisible();

    await expect(
        page.getByText('Category: Women > Tops')
    ).toBeVisible();

    await expect(
        page.getByText('Rs. 500')
    ).toBeVisible();

    await expect(
        page.getByText('Availability: In Stock')
    ).toBeVisible();

    await expect(
        page.getByText('Condition: New')
    ).toBeVisible();

    await expect(
        page.getByText('Brand: Polo')
    ).toBeVisible();
});

test('TC_PROD_003 - Verify product can be added to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();

    await productsPage.addProductToCart();

    await expect(
        page.getByText('Shopping Cart')
    ).toBeVisible();

    await expect(
        page.locator('#cart_info').getByText('Blue Top')
    ).toBeVisible();
});

test('TC_PROD_004 - Verify product quantity in cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();

    await productsPage.openFirstProductDetails();

    await productsPage.addProductWithQuantity(4);

    await expect(
        page.locator('#cart_info')
            .locator('.cart_quantity button')
    ).toHaveText('4');
});

test('TC_PROD_006 - Verify search with no matching product', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();

    await productsPage.searchProduct('NonExistingProduct123');

    await expect(
        page.getByText('Searched Products')
    ).toBeVisible();

    await expect(
        page.locator('.productinfo')
    ).toHaveCount(0);
});

test('TC_PROD_007 - Verify case-insensitive product search', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();

    await productsPage.searchProduct('blue top');

    await expect(
        page.getByText('Searched Products')
    ).toBeVisible();

    await expect(
        page.getByText('Blue Top', { exact: true }).first()
    ).toBeVisible();
});

test('TC_PROD_008 - Verify cart after page reload', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();

    await productsPage.addProductToCart();

    await page.reload();

    await page.getByRole('link', { name: 'Cart' }).click();

    await expect(
        page.locator('#cart_info').getByText('Blue Top')
    ).toBeVisible();
});

test('TC_PROD_009 - Verify product can be removed from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();

    await productsPage.addProductToCart();

    await productsPage.removeProductFromCart();

    await expect(
        page.getByText('Cart is empty!')
    ).toBeVisible();
});

test('TC_PROD_010 - Verify cart total price', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.openProductsPage();

    await productsPage.openFirstProductDetails();

    await productsPage.addProductWithQuantity(2);

    await expect(
        page.locator('.cart_total_price')
    ).toHaveText('Rs. 1000');
});