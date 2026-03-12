import { test, expect } from '@playwright/test';

test('Flipkart search functionality', async ({ page }) => {

  await page.goto('https://www.flipkart.com');

  const closeBtn = page.locator('button:has-text("✕")');

  if (await closeBtn.isVisible()) {
    await closeBtn.click();
  }

  await page.fill('input[name="q"]', 'mobile');

  await page.keyboard.press('Enter');

  await expect(page).toHaveTitle(/Flipkart/);

});