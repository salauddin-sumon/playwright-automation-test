
class LoginPage {

    constructor(page) {
        this.page = page;

        // Navigation locator
        this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });

        // Login form locators
        this.emailInput = page.locator('[data-qa="login-email"]');
        this.passwordInput = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');

        this.logoutLink = page.getByRole('link', { name: 'Logout' });
    }

    async openLoginPage() {
        await this.page.goto('/');
        await this.signupLoginLink.click();
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async logout() {
        await this.logoutLink.click();
    }
}

module.exports = LoginPage;
