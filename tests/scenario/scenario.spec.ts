import { test } from '@playwright/test';

// SCENARIO.md, step 2: write these tests. Replace each test.fixme with test and fill in the body.
// You may split them into several files (one per feature) and rename them; keep them in tests/scenario/.

test.describe('Login', () => {
  test.fixme('shows an error for a wrong password and stays on the login page', async () => {});
});

test.describe('New request wizard', () => {
  test.fixme('keeps the citizen on step 1 when the title is too short', async () => {});
});

test.describe('My Requests', () => {
  test.fixme('shows a newly submitted request as Submitted', async () => {});
  test.fixme('opens the details of a request from the list', async () => {});
});
