import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test("loads and shows V1 features", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Aimefo" })).toBeVisible();
    await expect(page.getByText("Privacy First")).toBeVisible();
    await expect(
      page.getByText("Upload meeting transcript"),
    ).toBeVisible();
  });
});

test.describe("Health API", () => {
  test("returns ok status", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.status).toBe("ok");
    expect(body.timestamp).toBeDefined();
  });
});
