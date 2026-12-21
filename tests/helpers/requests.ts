import { expect, type Page, test } from "@playwright/test";

/**
 * A title no other test (or earlier run) has used, so tests never find each other's data.
 * Example: uniqueTitle('Broken street light') -> "Broken street light mj3k2x1a-0"
 */
export function uniqueTitle(prefix = "Test request"): string {
  return `${prefix} ${Date.now().toString(36)}-${test.info().workerIndex}`;
}

/**
 * Submits a valid service request through the New Request wizard.
 * The citizen must already be logged in. When the function returns, the request
 * has been saved and My Requests is visible.
 */
export async function submitRequest(page: Page, title: string): Promise<void> {
  await page.getByRole("link", { name: "New Request" }).click();

  await page.getByRole("textbox", { name: "Title" }).fill(title);
  await page
    .getByRole("textbox", { name: "Description" })
    .fill("The lamp in front of no. 12 has been off for a week.");
  await page.getByRole("combobox").click();
  await page.getByRole("option", { name: "Roads & Infrastructure" }).click();
  await expect(page.getByRole("combobox")).toContainText(
    "Roads & Infrastructure",
  );
  await page.getByRole("button", { name: "Next" }).click();

  await page
    .getByRole("textbox", { name: "Street Address" })
    .fill("12 Main St");
  await page.getByRole("textbox", { name: "City" }).fill("Sofia");
  await page.getByRole("textbox", { name: "Postal Code" }).fill("1000");
  await page
    .getByRole("textbox", { name: "Location Description" })
    .fill("In front of the bakery");
  await page.getByRole("button", { name: "Next" }).click();

  await page.getByRole("textbox", { name: "Email" }).fill("john@example.com");
  await page.getByRole("textbox", { name: "Phone" }).fill("+359888123456");
  await page.getByRole("button", { name: "Next" }).click();

  await page
    .getByRole("checkbox", { name: "I agree to the terms and conditions" })
    .check();
  await page.getByRole("button", { name: "Next" }).click();

  await page.getByRole("button", { name: "Submit Request" }).click();
  await expect(page.getByTestId("cs-submit-success")).toContainText(
    "Your service request has been submitted successfully!",
  );
  await expect(page).toHaveURL("/citizen/requests");
}
