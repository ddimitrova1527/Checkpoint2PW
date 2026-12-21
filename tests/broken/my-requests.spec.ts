import { test, expect, type Page } from "@playwright/test";
import { loginAs } from "../helpers/auth";
import { uniqueTitle } from "../helpers/requests";

// BROKEN TEST 2
// Sometimes it passes, sometimes it does not. Run the second test on its own:
//   npx playwright test tests/broken/my-requests.spec.ts -g "Submitted"
// Find the root cause, fix it properly and explain it in FIXES.md.

async function submitBrokenStreetLightRequest(
  page: Page,
  title: string,
): Promise<void> {
  await loginAs(page, "Citizen");
  await page.getByRole("link", { name: "New Request" }).click();

  // Step 1: Basic Information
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
  await expect(
    page.getByRole("textbox", { name: "Street Address" }),
  ).toBeVisible();

  // Step 2: Location Details
  await page
    .getByRole("textbox", { name: "Street Address" })
    .fill("12 Main St");
  await page.getByRole("textbox", { name: "City" }).fill("Sofia");
  await page.getByRole("textbox", { name: "Postal Code" }).fill("1000");
  await page
    .getByRole("textbox", { name: "Location Description" })
    .fill("In front of the bakery");
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();

  // Step 3: Contact Information
  await page.getByRole("textbox", { name: "Email" }).fill("john@example.com");
  await page.getByRole("textbox", { name: "Phone" }).fill("+359888123456");
  await page.getByRole("button", { name: "Next" }).click();
  await expect(
    page.getByRole("checkbox", { name: "I agree to the terms and conditions" }),
  ).toBeVisible();

  // Step 4: Additional Details
  await page
    .getByRole("checkbox", { name: "I agree to the terms and conditions" })
    .check();
  await page.getByRole("button", { name: "Next" }).click();
  await expect(
    page.getByRole("button", { name: "Submit Request" }),
  ).toBeVisible();

  // Step 5: Review
  await page.getByRole("button", { name: "Submit Request" }).click();
  await expect(page.getByTestId("cs-submit-success")).toContainText(
    "Your service request has been submitted successfully!",
  );
}

test("citizen submits a broken street light request", async ({ page }) => {
  const title = uniqueTitle("Broken street light");
  await submitBrokenStreetLightRequest(page, title);
  await expect(page.getByTestId("cs-submit-success")).toContainText(
    "Your service request has been submitted successfully!",
  );
});

test("the new request shows up in My Requests as Submitted", async ({
  page,
}) => {
  const title = uniqueTitle("Broken street light");
  await submitBrokenStreetLightRequest(page, title);
  await page.goto("/citizen/requests");

  await page.getByPlaceholder("Search requests").fill(title);
  const row = page.getByRole("row").filter({ hasText: title }).first();
  await expect(row).toContainText("Submitted");
});
