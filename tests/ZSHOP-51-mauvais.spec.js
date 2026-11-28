const { test, expect } = require('@playwright/test');

test.only('code promo', async ({ page }) => {
  await page.goto('/fr/cart');
  await page.waitForTimeout(3000);
  await page.locator('div.flex > button:nth-child(3)').click();
  await page.locator('input').fill('EXPIRED');
  await page.locator('button:nth-child(2)').click();
  await expect(page.getByText('Code invalide')).toBeVisible();
});
