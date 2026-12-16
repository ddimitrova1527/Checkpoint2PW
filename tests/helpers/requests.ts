import { type Page, test } from '@playwright/test';

/**
 * A title no other test (or earlier run) has used, so tests never find each other's data.
 * Example: uniqueTitle('Broken street light') -> "Broken street light mj3k2x1a-0"
 */
export function uniqueTitle(prefix = 'Test request'): string {
  return `${prefix} ${Date.now().toString(36)}-${test.info().workerIndex}`;
}

/**
 * TODO (SCENARIO.md, step 1): submit a valid service request through the New Request wizard.
 * The citizen must already be logged in. When the function returns, the request is saved.
 *
 * Hints:
 * - Open the wizard with the "New Request" link in the header. It has 5 steps; "Next" moves on, the last step has "Submit Request".
 * - Description: at least 30 characters, or the portal refuses to submit.
 * - Category is a Material UI select: click the combobox, then the option (as in session 16).
 * - Step 4 needs the "I agree to the terms and conditions" checkbox.
 * - "Saved" means you SEE it: the success message, then the redirect to /citizen/requests.
 */
export async function submitRequest(page: Page, title: string): Promise<void> {
  throw new Error(`TODO: write submitRequest (asked to submit "${title}" on ${page.url()})`);
}
