import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** Snapshot: the PBS annexes of 26 November and 3 December 2026. */

for (const locale of ["en", "ur"]) {
  for (const path of ["/prices", "/prices/lahore", "/prices/sugar", "/about/data", "/about/data/pbs"]) {
    test(`axe: /${locale}${path} has no serious or critical issues`, async ({ page }) => {
      await page.goto(`/${locale}${path}`);
      await expect(page.locator("h1")).toHaveCount(1);
      for (const scheme of ["light", "dark"] as const) {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        const blocking = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        expect(blocking.map((v) => `${scheme} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      }
    });
  }
}

test("choosing an earlier week swaps in that week's prices", async ({ page }) => {
  await page.goto("/en/prices/lahore");
  const sugar = page.getByRole("row", { name: /^Sugar/ });
  await page.getByRole("searchbox").fill("sugar");
  await expect(sugar).toContainText("Rs 142");
  await page.getByRole("button", { name: /Week ending 3 December 2026/ }).click();
  await page.getByRole("button", { name: /previous month/i }).click();
  await page.getByRole("button", { name: /November 26/ }).click();
  await expect(page.getByRole("button", { name: /Week ending 26 November 2026/ })).toBeVisible();
  await expect(sugar).toContainText("Rs 144");
});

test("the table search keeps only matching rows", async ({ page }) => {
  await page.goto("/en/prices/karachi");
  await expect(page.getByRole("row", { name: /^Petrol/ }).or(page.getByRole("row", { name: /^Wheat flour/ })).first()).toBeVisible();
  await page.getByRole("searchbox").fill("milk");
  await expect(page.getByRole("row", { name: /^Fresh milk/ })).toBeVisible();
  await expect(page.getByRole("row", { name: /^Wheat flour/ })).toHaveCount(0);
});

test("the city dropdown opens that city's page", async ({ page }) => {
  await page.goto("/en/prices");
  await page.getByRole("combobox", { name: "City" }).click();
  await page.getByRole("option", { name: "Quetta" }).click();
  await expect(page).toHaveURL(/\/en\/prices\/quetta$/);
});

test("a price links to its source page, which shows the newest week and the official file", async ({ page }) => {
  await page.goto("/en/prices/sugar");
  await page.getByRole("link", { name: "About this source" }).click();
  await expect(page).toHaveURL(/\/en\/about\/data\/pbs$/);
  await expect(page.getByRole("heading", { level: 1, name: "Pakistan Bureau of Statistics" })).toBeVisible();
  await expect(page.locator("time")).toHaveAttribute("datetime", "2026-12-03");
  await expect(page.getByRole("link", { name: "Open the last file we read" })).toHaveAttribute("href", /Annex_03\.12\.2026\.xlsx$/);
});
