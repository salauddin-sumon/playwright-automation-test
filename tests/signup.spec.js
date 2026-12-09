const { test, expect } = require('@playwright/test');
const SignupPage = require('../pages/SignupPage');
const signupData = require('../test-data/signupData');



for (const [index, user] of signupData.entries()) {
    test(`TC_REG_00${index + 1} - Register User ${index + 1}`, async ({ page }) => {

    const signupPage = new SignupPage(page);

    await page.goto('/');

    await page.getByRole('link', { name: 'Signup / Login' }).click();

    await signupPage.startSignup(
        user.name,
        user.email
    );

    await expect(
        page.getByText('ENTER ACCOUNT INFORMATION')
    ).toBeVisible();

    await signupPage.fillAccountInformation(user);

    await expect(
        page.getByText('ACCOUNT CREATED!')
    ).toBeVisible();

    await signupPage.continueAfterSignup();

    await expect(
        page.getByText(`Logged in as ${user.name}`)
    ).toBeVisible();

    await signupPage.deleteAccount();

    await expect(
        page.getByText('ACCOUNT DELETED!')
    ).toBeVisible();

});
}


test('TC_DELETE_002 - Verify deleted account cannot login', async ({ page }) => {
    const signupPage = new SignupPage(page);
    const LoginPage = require('../pages/LoginPage');
    const loginPage = new LoginPage(page);

    const user = signupData[0];

    await page.goto('/');
    await page.getByRole('link', { name: 'Signup / Login' }).click();

    await signupPage.startSignup(user.name, user.email);

    await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();

    await signupPage.fillAccountInformation(user);

    await expect(page.getByText('ACCOUNT CREATED!')).toBeVisible();

    await signupPage.continueAfterSignup();

    await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

    await signupPage.deleteAccount();

    await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible();

    await loginPage.openLoginPage();
    await loginPage.login(user.email, user.password);

    await expect(
        page.getByText('Your email or password is incorrect!')
    ).toBeVisible();
});

