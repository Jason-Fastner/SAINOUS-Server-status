import { test, expect } from '@playwright/test';

test.describe('Hugo Site Rendering E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the local Hugo site
    await page.goto('/');
  });

  test('Main page loads successfully', async ({ page }) => {
    // Wait for a core element to ensure the page is loaded
    await page.waitForSelector('.category');
    const pageTitle = await page.title();
    expect(pageTitle).toContain('Eggsample Status');
  });

  test('Categories are rendered properly', async ({ page }) => {
    const webseiteCategory = await page.locator('text="Webseite"').first();
    await expect(webseiteCategory).toBeVisible();

    const cdnCategory = await page.locator('text="CDN Server Status"');
    await expect(cdnCategory).toBeVisible();
  });

  test('Systems and their statuses are present in the DOM', async ({ page }) => {
    const website = await page.locator('text="Website"').first();
    await expect(website).toBeVisible();

    const api = await page.locator('text="API"').first();
    await expect(api).toBeVisible();

    const mediaProxy = await page.locator('text="Media Proxy"').first();
    await expect(mediaProxy).toBeVisible();
  });

  test('Incident history is visible', async ({ page }) => {
    const incidentHistoryHeader = await page.locator('h2:has-text("Vorfallshistorie")');
    await expect(incidentHistoryHeader).toBeVisible();
  });
});
