import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.screencast.start();
  await page.goto('https://google.com'); // Locate the search input using the 'name' attribute or Aria role const searchBox = page.locator('textarea[name="q"], input[name="q"]'); // Fill the search query and press Enter await searchBox.fill('Playwright web testing'); await searchBox.press('Enter'); // // Wait for the results container to appear await page.waitForSelector('#search'); // Optional: Take a screenshot of the results page


const searchBox = page.locator('textarea[name="q"], input[name="q"]'); // Fill the search query and press Enter await searchBox.fill('Playwright web testing'); await searchBox.press('Enter'); // // Wait for the results container to appear await page.waitForSelector('#search');

await page.screenshot({ path: 'google_results.png' });
  // await page.goto('https://playwright.dev/');

  // Click the get started link.
  // await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  // await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
await page.screencast.stop();
});




