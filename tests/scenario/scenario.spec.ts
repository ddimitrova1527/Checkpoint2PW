import { expect, test } from "@playwright/test";
import { credentialsOf, loginAs } from "../helpers/auth";
import { submitRequest, uniqueTitle } from "../helpers/requests";

test.describe("Login", () => {
  test("shows an error for a wrong password and stays on the login page", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(credentialsOf("Citizen").email);
    await page.getByLabel("Password").fill("wrong-password");
    await page.getByRole("button", { name: "Login", exact: true }).click();

    await expect(page.getByText("Invalid email or password")).toBeVisible();
    await expect(page).toHaveURL("/login");
  });
});

test.describe("New request wizard", () => {
  test("keeps the citizen on step 1 when the title is too short", async ({
    page,
  }) => {
    await loginAs(page, "Citizen");
    await page.getByRole("link", { name: "New Request" }).click();
    await page.getByRole("textbox", { name: "Title" }).fill("abcd");
    await page.getByRole("button", { name: "Next" }).click();

    await expect(page.getByTestId("cs-new-request-error-title")).toHaveText(
      "Title must be at least 5 characters",
    );
    await expect(
      page.getByRole("heading", { name: "Step 1 of 5: Basic Information" }),
    ).toBeVisible();
  });
});

test.describe("My Requests", () => {
  test("shows a newly submitted request as Submitted", async ({ page }) => {
    const title = uniqueTitle("Broken street light");
    await loginAs(page, "Citizen");
    await submitRequest(page, title);

    await page.getByPlaceholder("Search requests").fill(title);
    const rows = page.getByRole("row").filter({ hasText: title });
    await expect(rows).toHaveCount(1);
    await expect(rows).toContainText("Submitted");
  });

  test("opens the details of a request from the list", async ({ page }) => {
    const title = uniqueTitle("Broken street light");
    await loginAs(page, "Citizen");
    await submitRequest(page, title);

    await page.getByPlaceholder("Search requests").fill(title);
    const row = page.getByRole("row").filter({ hasText: title });
    await expect(row).toHaveCount(1);
    await row.getByRole("button", { name: "View Details" }).click();

    await expect(page).toHaveURL(/\/request\/[^/]+$/);
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
  });
});
