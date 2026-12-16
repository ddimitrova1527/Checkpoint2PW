import { test, expect } from '@playwright/test';

// BROKEN TEST 1
// It fails in Chromium and Firefox. Find the root cause, fix it properly and explain it in FIXES.md.
// "Properly" means: no retries, no longer timeouts, no sleeps.

test('citizen sees the app header after logging in', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.CITIZEN_EMAIL!);
  await page.getByLabel('Password').fill(process.env.DEMO_PASSWORD!);
  await page.getByRole('button', { name: 'Login' }).click();

  // the header needs a moment to appear
  await page.waitForTimeout(500);
  const headerShown = await page.getByRole('banner').isVisible();
  expect(headerShown).toBe(true);
});
