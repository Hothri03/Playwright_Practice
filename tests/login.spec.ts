import { test, expect } from "@playwright/test";

test("Tracktion login and logout", async ({ page }) => {
  // Open Tracktion QA
  await page.goto("https://tracktion-qa.nforceone.ai/");

  // Navigate to Sign In
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Sign In" })
    .click();

  // Enter email
  await page
    .getByRole("textbox", { name: "Email" })
    .fill(process.env.TRACKTION_EMAIL!);

  // Enter password
  await page
    .getByRole("textbox", { name: "Password" })
    .fill(process.env.TRACKTION_PASSWORD!);

  // Click Sign In
  await page.getByRole("button", { name: "Sign In" }).click();

  // Verify successful login
  await expect(
    page.getByRole("button", { name: "Account menu" }),
  ).toBeVisible();

  // Open account menu
  await page.getByRole("button", { name: "Account menu" }).click();

  // Verify Logout option
  await expect(page.getByRole("menuitem", { name: "Logout" })).toBeVisible();

  // Logout
  await page.getByRole("menuitem", { name: "Logout" }).click();

  // Verify successful logout
  // Verify successful logout
  await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();

  await expect(page.getByRole("textbox", { name: "Password" })).toBeVisible();
});
