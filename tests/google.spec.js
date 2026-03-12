import { test, expect } from '@playwright/test';

test('Google search functionality', async ({ page }) => {

  // open website
  await page.goto('https://www.google.com');

  // enter text in search box
  await page.fill('textarea[name="q"]', 'Playwright testing');

  // press enter
  await page.keyboard.press('Enter');

  // verify title
  await expect(page).toHaveTitle(/Playwright/);

});