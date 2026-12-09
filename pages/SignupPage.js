
class SignupPage {

    constructor(page) {
        this.page = page;

        // Initial signup form
        this.nameInput = page.locator('[data-qa="signup-name"]');
        this.emailInput = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');

        this.passwordInput = page.locator('[data-qa="password"]');

        this.firstNameInput = page.locator('[data-qa="first_name"]');
        this.lastNameInput = page.locator('[data-qa="last_name"]');

        this.addressInput = page.locator('[data-qa="address"]');
        this.countrySelect = page.locator('[data-qa="country"]');

        this.stateInput = page.locator('[data-qa="state"]');
        this.cityInput = page.locator('[data-qa="city"]');
        this.zipcodeInput = page.locator('[data-qa="zipcode"]');
        this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');

        this.createAccountButton = page.locator('[data-qa="create-account"]');
        this.continueButton = page.getByText('Continue', { exact: true });
        this.deleteAccountButton = page.getByText('Delete Account', { exact: true });
    }



    async startSignup(name, email) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupButton.click();

    }


    async fillAccountInformation(user) {

        await this.passwordInput.fill(user.password);

        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);

        await this.addressInput.fill(user.address);

        await this.countrySelect.selectOption({ label: user.country });

        await this.stateInput.fill(user.state);
        await this.cityInput.fill(user.city);
        await this.zipcodeInput.fill(user.zipcode);
        await this.mobileNumberInput.fill(user.mobileNumber);

        await this.createAccountButton.click();
    }

    async continueAfterSignup() {
        await this.continueButton.click();
    }

    async deleteAccount() {
    await this.deleteAccountButton.click();
    await this.page.waitForURL('**/delete_account');
}



}

module.exports = SignupPage;
