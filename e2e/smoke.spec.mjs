// Smoke tests. Tagged @smoke so the CD job can run them against the live site after a deploy.
import { test, expect } from './fixtures.mjs';

const PROJECTS = ['FlightNudge', 'HeyTurbulence', 'Voykoo', 'Tuckd'];

test.describe('smoke @smoke', () => {
  test('profile shows who I am, where I work and what I built', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText('Panshul Bharadwaj');
    for (const heading of ['Projects', 'Experience', 'Skills and tools', 'Get in touch']) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }
    await expect(page.locator('#experience')).toContainText('Deloitte USI');
    await expect(page.locator('#experience')).toContainText('SoftClouds');
    await expect(page.locator('#skills')).toContainText('MS Ramaiah University of Applied Sciences');
    await expect(page.locator('#work h3')).toHaveText(PROJECTS);
    await expect(page.getByRole('link', { name: 'Open Voykoo' })).toHaveAttribute('href', 'https://voykoo.com/');
    // Voykoo is live: tagged so, with both store listings one tap away.
    const voykoo = page.locator('#work article', { hasText: 'Voykoo' }).first();
    await expect(voykoo.getByText('Live', { exact: true })).toBeVisible();
    await expect(voykoo.getByRole('link', { name: 'Voykoo on the App Store' })).toHaveAttribute('href', 'https://apps.apple.com/app/id6836862328');
    await expect(voykoo.getByRole('link', { name: 'Voykoo on Google Play' })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.heyroamly.app');
    await expect(page.locator('body')).not.toContainText(/Duely|HeyRoamly/i);
    await expect(page.locator('#contact')).toContainText('bharadwajpanshul@gmail.com');

    // Nothing on the page reads as job hunting: Deloitte colleagues can see it.
    await expect(page.locator('body')).not.toContainText(/open to work|a role you think/i);

    // Every skill group is listed, Oracle first.
    await expect(page.locator('#skills h3').first()).toHaveText('Oracle Cloud');
  });

  test('Page Destroyer is absent from the portfolio and its standalone pages still load', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Page Destroyer', { exact: true })).toHaveCount(0);
    for (const path of ['/page-destroyer/', '/page-destroyer/privacy/']) {
      const res = await page.goto(path);
      expect(res.ok()).toBe(true);
    }
    await expect(page.locator('h1')).toContainText('Privacy');
  });

  test('HeyTurbulence links to heyturbulence.com, and its old copy here is gone', async ({ page, request }) => {
    await page.goto('/');
    const card = page.locator('#work article', { hasText: 'HeyTurbulence' }).first();
    await expect(card.getByRole('link', { name: /Open HeyTurbulence/ })).toHaveAttribute('href', 'https://heyturbulence.com/');
    for (const old of ['/heyturbulence/', '/airmap/']) expect((await request.get(old)).status(), old).toBe(404);
  });

  test('FlightNudge is featured first and links to flightnudge.com', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('#work article').first();
    await expect(card.locator('h3')).toHaveText('FlightNudge');
    await expect(card.getByText('Live', { exact: true })).toBeVisible();
    await expect(card.getByRole('link', { name: 'FlightNudge on the App Store' })).toHaveAttribute('href', 'https://apps.apple.com/app/id6845863471');
    await expect(card.getByRole('link', { name: /Open FlightNudge/ })).toHaveAttribute('href', 'https://flightnudge.com/');
    await expect(card.getByRole('img', { name: /FlightNudge/ })).toBeVisible();
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /FlightNudge/);
    await expect(page.locator('body')).not.toContainText(/Airbourne/i);
  });

  test('Tuckd is shown as in development, with nothing to open yet', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('#work article', { hasText: 'Tuckd' }).last();
    await expect(card.getByText('In development', { exact: true })).toBeVisible();
    await expect(card.getByRole('link')).toHaveCount(0);
    await expect(card.getByRole('img', { name: /Tuckd/ })).toBeVisible();
  });

  test('hero terminal types its intro, then takes commands', async ({ page }) => {
    await page.goto('/');
    const input = page.getByLabel('Terminal command. Type help to see what it can do.');
    await expect(input).toBeVisible({ timeout: 10_000 });
    const log = page.getByRole('log', { name: 'Terminal output' });

    await input.fill('help');
    await input.press('Enter');
    await expect(log).toContainText('jump to a section');

    await input.fill('whoami');
    await input.press('Enter');
    await expect(log).toContainText('Panshul Bharadwaj, Technology Consultant');

    await input.fill('nope');
    await input.press('Enter');
    await expect(log).toContainText('command not found: nope');

    await input.fill('work');
    await input.press('Enter');
    await expect(page).toHaveURL(/#work$/);
  });

  test('theme toggle switches between light and dark', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);
    await page.getByRole('button', { name: 'Toggle light and dark theme' }).click();
    await expect(html).toHaveClass(/dark/);
  });

  test('fits a phone screen without sideways scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await expect(page.locator('#work h3').first()).toBeAttached();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
