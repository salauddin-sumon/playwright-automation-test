const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test('TC_CHECKOUT_001 - Verify checkout page opens', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login
    await loginPage.openLoginPage();
    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    // Add a product and open cart
    await productsPage.openProductsPage();
    await productsPage.addProductToCart();

    // Proceed to checkout
    await cartPage.checkoutButton.click();

    // Verify checkout page
    await expect(checkoutPage.deliveryAddress).toBeVisible();
});

test('TC_CHECKOUT_002 - Verify delivery and billing addresses', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.openLoginPage();
    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    await productsPage.openProductsPage();
    await productsPage.addProductToCart();

    await cartPage.checkoutButton.click();

    await expect(checkoutPage.deliveryAddress).toBeVisible();
    await expect(checkoutPage.billingAddress).toBeVisible();
});

test('TC_CHECKOUT_003 - Verify order review section', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.openLoginPage();
    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    await productsPage.openProductsPage();
    await productsPage.addProductToCart();

    await cartPage.checkoutButton.click();

    await expect(checkoutPage.reviewOrder).toBeVisible();
    await expect(checkoutPage.reviewOrder).toContainText('Blue Top');
});

test('TC_CHECKOUT_004 - Verify payment form opens', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.openLoginPage();
    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    await productsPage.openProductsPage();
    await productsPage.addProductToCart();

    await cartPage.checkoutButton.click();

    await checkoutPage.placeOrder();

    await expect(checkoutPage.nameOnCard).toBeVisible();
    await expect(checkoutPage.cardNumber).toBeVisible();
    await expect(checkoutPage.cvc).toBeVisible();
});

test('TC_CHECKOUT_005 - Verify successful order placement', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.openLoginPage();
    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    await productsPage.openProductsPage();
    await productsPage.addProductToCart();

    await cartPage.checkoutButton.click();

    await checkoutPage.verifyCheckoutDetails();

    await checkoutPage.placeOrder();

    await checkoutPage.enterPaymentDetails({
        name: 'Test User',
        cardNumber: '1234567890123456',
        cvc: '123',
        expiryMonth: '12',
        expiryYear: '2028'
    });

    await checkoutPage.confirmPayment();

    await checkoutPage.verifyOrderConfirmation();

    await expect(checkoutPage.orderConfirmation).toBeVisible();
});