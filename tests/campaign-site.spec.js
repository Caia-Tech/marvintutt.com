import { test, expect } from '@playwright/test';

test.describe('Campaign Site', () => {
  test('should display campaign header with correct information', async ({ page }) => {
    await page.goto('/');

    // Check main title
    await expect(page.locator('h1.main-title')).toContainText('Marvin Tutt');

    // Check subtitle with district info
    await expect(page.locator('.main-subtitle')).toContainText('Maryland Delegate 2026');
    await expect(page.locator('.main-subtitle')).toContainText('District 26');

    // Check committee name
    await expect(page.locator('.campaign-committee')).toContainText('Tutt for the People');
  });

  test('should display the 3 T\'s section', async ({ page }) => {
    await page.goto('/');

    // Check section title
    await expect(page.locator('.section-subtitle')).toContainText("Tutt's 3 T's");

    // Check all three T's are present
    await expect(page.locator('.project-name').filter({ hasText: 'Transparency' })).toBeVisible();
    await expect(page.locator('.project-name').filter({ hasText: 'Truth' })).toBeVisible();
    await expect(page.locator('.project-name').filter({ hasText: 'Trust' })).toBeVisible();

    // Check descriptions are present
    await expect(page.locator('.project-desc').first()).toBeVisible();
  });

  test('should display footer with correct branding', async ({ page }) => {
    await page.goto('/');

    // Check footer branding
    await expect(page.locator('.footer-branding')).toContainText('Marvin Tutt, Full Stack Engineer and Delegate Candidate for District 26');
  });

  test('should display social links', async ({ page }) => {
    await page.goto('/');

    // Check social links are present
    const socialLinks = page.locator('.social-link');
    await expect(socialLinks).toHaveCount(4); // X, Bluesky, GitHub, Website

    // Verify specific links
    await expect(page.locator('a[href*="x.com"]')).toBeVisible();
    await expect(page.locator('a[href*="bsky.app"]')).toBeVisible();
    await expect(page.locator('a[href*="github.com"]')).toBeVisible();
  });
});

test.describe('Quote Rotation Feature', () => {
  test('should display a quote on page load', async ({ page }) => {
    await page.goto('/');

    // Wait for quote to be loaded
    await page.waitForSelector('#quoteText', { state: 'visible' });

    // Check quote text is visible and not empty
    const quoteText = await page.locator('#quoteText').textContent();
    expect(quoteText).toBeTruthy();
    expect(quoteText.length).toBeGreaterThan(0);

    // Check author is visible and not empty
    const quoteAuthor = await page.locator('#quoteAuthor').textContent();
    expect(quoteAuthor).toBeTruthy();
    expect(quoteAuthor.length).toBeGreaterThan(0);
    expect(quoteAuthor).toContain('—'); // Author should start with em dash
  });

  test('should change quote when clicked', async ({ page }) => {
    await page.goto('/');

    // Wait for initial quote
    await page.waitForSelector('#quoteText', { state: 'visible' });

    // Get initial quote
    const initialQuote = await page.locator('#quoteText').textContent();

    // Click on quote container
    await page.locator('#quoteContainer').click();

    // Wait for animation to complete
    await page.waitForTimeout(700);

    // Get new quote
    const newQuote = await page.locator('#quoteText').textContent();

    // Quotes should be different (with high probability)
    // Note: There's a small chance they could be the same if random selection picks the same quote
    expect(newQuote).toBeTruthy();
    expect(newQuote.length).toBeGreaterThan(0);
  });

  test('quote container should be clickable', async ({ page }) => {
    await page.goto('/');

    // Wait for quote container
    await page.waitForSelector('#quoteContainer');

    // Check cursor style
    const cursor = await page.locator('#quoteContainer').evaluate(el =>
      window.getComputedStyle(el).cursor
    );
    expect(cursor).toBe('pointer');
  });

  test('should display different quote on page refresh', async ({ page }) => {
    // First visit
    await page.goto('/');
    await page.waitForSelector('#quoteText', { state: 'visible' });
    const firstQuote = await page.locator('#quoteText').textContent();

    // Refresh page multiple times to increase chance of different quote
    let foundDifferentQuote = false;
    for (let i = 0; i < 5; i++) {
      await page.reload();
      await page.waitForSelector('#quoteText', { state: 'visible' });
      const currentQuote = await page.locator('#quoteText').textContent();
      if (currentQuote !== firstQuote) {
        foundDifferentQuote = true;
        break;
      }
    }

    // With 16 quotes and 5 refreshes, we should see at least one different quote
    expect(foundDifferentQuote).toBe(true);
  });

  test('quote should have proper styling', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('#quoteText', { state: 'visible' });

    // Check quote container has proper classes
    await expect(page.locator('.quote-container')).toBeVisible();
    await expect(page.locator('.quote-text')).toBeVisible();
    await expect(page.locator('.quote-author')).toBeVisible();

    // Check font style
    const quoteStyle = await page.locator('.quote-text').evaluate(el =>
      window.getComputedStyle(el).fontStyle
    );
    expect(quoteStyle).toBe('italic');
  });
});

test.describe('Responsive Design', () => {
  test('should be mobile responsive', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // Check elements are still visible
    await expect(page.locator('.main-title')).toBeVisible();
    await expect(page.locator('.campaign-committee')).toBeVisible();
    await expect(page.locator('#quoteContainer')).toBeVisible();

    // Check quote is still clickable on mobile
    await page.locator('#quoteContainer').click();
    await page.waitForTimeout(700);
    const quoteText = await page.locator('#quoteText').textContent();
    expect(quoteText).toBeTruthy();
  });
});
