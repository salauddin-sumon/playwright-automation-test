const { test, expect } = require('@playwright/test');
const SubscriptionPage = require('../pages/SubscriptionPage');

test('TC_SUB_001 - Verify subscription section is visible', async ({ page }) => {
    const subscriptionPage = new SubscriptionPage(page);

    await subscriptionPage.openSubscriptionSection();

    await expect(subscriptionPage.subscriptionHeading).toBeVisible();
    await expect(subscriptionPage.emailInput).toBeVisible();
    await expect(subscriptionPage.subscribeButton).toBeVisible();
});

test('TC_SUB_002 - Verify successful subscription', async ({ page }) => {
    const subscriptionPage = new SubscriptionPage(page);

    await subscriptionPage.openSubscriptionSection();
    await subscriptionPage.subscribe('sumon.subscription.test@gmail.com');

    await expect(subscriptionPage.successMessage).toBeVisible();
});

test('TC_SUB_003 - Verify subscription with invalid email', async ({ page }) => {
    const subscriptionPage = new SubscriptionPage(page);

    await subscriptionPage.openSubscriptionSection();
    await subscriptionPage.subscribe('invalid-email');

    await expect(subscriptionPage.successMessage).not.toBeVisible();
});