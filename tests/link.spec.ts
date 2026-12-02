import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("returns 'Learn hydro-js'", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("a")).toContainText("Learn hydro-js.");
  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
  expect(accessibilityScanResults.violations).toEqual([]);
});

test("reports and retries a failed app fragment", async ({ page }) => {
  let unavailable = true;
  await page.route("**/app/", async (route) => {
    if (unavailable) await route.fulfill({ status: 503 });
    else await route.continue();
  });

  await page.goto("/");
  await expect(page.getByRole("alert")).toHaveText(
    "The app could not be loaded.",
  );
  unavailable = false;
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(
    page.getByRole("link", { name: "Learn hydro-js." }),
  ).toBeVisible();
});

test("reports and retries a failed link fragment", async ({ page }) => {
  let unavailable = true;
  await page.route("**/link/", async (route) => {
    if (unavailable) await route.fulfill({ status: 503 });
    else await route.continue();
  });

  await page.goto("/");
  await expect(page.getByRole("alert")).toHaveText(
    "The link could not be loaded.",
  );
  unavailable = false;
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(
    page.getByRole("link", { name: "Learn hydro-js." }),
  ).toBeVisible();
});

test("prioritizes the splash image and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator('meta[name="text-scale"]')).toHaveAttribute(
    "content",
    "scale",
  );
  await expect(page.locator('link[rel="preload"][as="image"]')).toHaveAttribute(
    "fetchpriority",
    "high",
  );
  const image = page.locator("main img");
  await expect(image).toHaveAttribute("fetchpriority", "high");
  await expect(image).toHaveCSS("transition-duration", "0s");
});
