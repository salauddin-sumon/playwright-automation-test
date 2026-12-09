# Playwright Automation – Automation Exercise

This is my Playwright automation testing project, where I practiced automating different features of the [Automation Exercise](https://automationexercise.com/) website using JavaScript.

I used the Page Object Model (POM) to organize the code and keep page-related actions separate from the test cases.

## Tools & Technologies

- JavaScript
- Playwright
- Node.js
- Page Object Model (POM)
- Faker.js

## Project Structure

```text
automation-exercise-playwright/
├── pages/             # Page classes and locators
├── tests/             # Test cases
├── test-data/         # Test data
├── playwright.config.js
├── package.json
└── README.md
```

## What I Tested

I created 38 test cases covering the following areas:

| Module | Test Cases |
|---|---:|
| Homepage | 5 |
| Login & Logout | 6 |
| Signup & Account Deletion | 4 |
| Products & Search | 9 |
| Cart | 4 |
| Checkout | 5 |
| Subscription | 3 |
| Contact Us | 2 |
| Total | 38 |

Some of the scenarios include:

- Verifying homepage elements and navigation.
- Testing login with valid and invalid credentials.
- Registering new users and deleting accounts.
- Searching for products and checking product details.
- Adding, removing, and checking products in the cart.
- Testing the checkout process.
- Verifying subscription and contact forms.

## How to Run the Tests

Clone the repository:

```bash
git clone (https://github.com/salauddin-sumon/playwright-automation-test)
```

Go to the project directory:

```bash
cd automation-exercise-playwright
```

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.js
```

Run tests with the browser visible:

```bash
npx playwright test --headed
```

View the HTML report:

```bash
npx playwright show-report
```

## Latest Test Results

In my latest full test run:

- Total test cases: 38
- Passed on first attempt: 31
- Passed after retry: 7
- Final failed tests: 0

Some tests occasionally fail on the first attempt because the website can be slow or inconsistent. Playwright retries are enabled to handle these temporary issues.

## What I Learned

While working on this project, I practiced:

- Writing test cases with Playwright.
- Using different locators and assertions.
- Applying the Page Object Model.
- Working with dynamic test data using Faker.js.
- Testing different user flows.
- Running tests and reviewing HTML reports.
- Handling flaky tests and debugging failures.

This project is part of my journey into software testing and test automation. I'm continuing to improve my Playwright skills through practical projects.
