import { expect, test } from "@playwright/test";

test("home page opens the production CV product shell", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "CV Maker MN" })).toBeVisible();
  await expect(page.getByRole("link", { name: /CV эхлүүлэх/ })).toBeVisible();
});

test("core production routes are reachable", async ({ page }) => {
  for (const route of ["/templates", "/dashboard", "/checkout", "/admin/orders"]) {
    await page.goto(route);
    await expect(page.locator("body")).toBeVisible();
  }
});
