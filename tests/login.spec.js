const LoginPage = require('../pages/LoginPage');

const { test, expect } = require('@playwright/test');

test('TC_AUTH_001 - Verify login page opens', async ({ page }) => {

    await page.goto('/');

    await page.getByRole('link', { name: 'Signup / Login' }).click();

    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();

    await expect(page.locator('[data-qa="login-email"]')).toBeVisible();

    await expect(page.locator('[data-qa="login-password"]')).toBeVisible();

});



test('TC_AUTH_002 - Login with invalid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();

    await loginPage.login('wronguser123@gmail.com', 'WrongPassword123');

    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();

});

test('TC_AUTH_003 - Login with empty fields', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();

    await loginPage.login('', '');

    await expect(page).toHaveURL(/login/);

});



test('TC_AUTH_004 - Login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();

    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    await expect(page.getByText('Logged in as')).toBeVisible();

});


test('TC_LOGOUT_001 - Verify successful logout', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();
    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    await expect(page.getByText('Logged in as')).toBeVisible();

    await loginPage.logout();

    await expect(page).toHaveURL(/login/);
    await expect(
        page.getByRole('heading', { name: 'Login to your account' })
    ).toBeVisible();
});

test('TC_LOGOUT_002 - Verify user can login again after logout', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();
    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    await expect(page.getByText('Logged in as')).toBeVisible();

    await loginPage.logout();

    await loginPage.login('salauddinsumon07@gmail.com', 'salauddin1234');

    await expect(page.getByText('Logged in as')).toBeVisible();
});


