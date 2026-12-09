
const { test, expect } = require('@playwright/test');

test('TC_HOM_001 - Verify homepage loads successfully', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Automation Exercise/);
});

test('TC_HOM_002 - Verify website logo is visible', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('img[alt="Website for automation practice"]')).toBeVisible();
});

test('TC_HOM_003 - Verify navigation menu is visible', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Products' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cart' })).toBeVisible();
});

test('TC_HOM_004 - Verify Products navigation', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Products' }).click();

  await expect(page).toHaveURL(/products/);
});

test('TC_HOM_005 - Verify footer is visible', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('footer')).toBeVisible();
});
