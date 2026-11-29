import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

test("@a11y Ark chart preview shows and filters each chart family", async ({
  context,
  page,
}, testInfo) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.emulateMedia({ reducedMotion: "reduce" })
  const response = await openPreview(page, "ark-ui/chart")
  expect(response?.ok()).toBe(true)

  for (const family of ["Area", "Bar", "Line", "Pie", "Radar", "Radial"]) {
    await expect(
      page
        .getByRole("region", { name: `${family} chart`, exact: true })
        .getByRole("img", { name: `${family} chart`, exact: true }),
    ).toBeVisible()
    await expect(
      page.getByRole("region", { name: `${family} examples`, exact: true }),
    ).toBeVisible()
  }

  await expect(
    page.getByRole("region", { name: "Tooltip examples", exact: true }),
  ).toBeVisible()

  await page
    .getByRole("button", { name: /Copy .* source/ })
    .first()
    .click()
  const source = await page.evaluate(() => navigator.clipboard.readText())
  expect(source).toContain('"@/components/ui/chart"')
  expect(source).toContain('"@tanstack/charts"')
  expect(source).not.toContain("@/catalog/")

  const series = page.getByRole("combobox", { name: "Series", exact: true })
  await series.click()
  await page.getByRole("option", { name: "Mobile", exact: true }).click()
  await expect(series).toHaveText("Mobile")

  const table = page.getByRole("table", { name: "Chart data" })
  await expect(table).toBeHidden()
  await page.getByRole("button", { name: "View data table" }).click()
  await expect(
    table.getByRole("cell", { name: "Mobile", exact: true }).first(),
  ).toBeVisible()
  await expect(
    table.getByRole("cell", { name: "Desktop", exact: true }),
  ).toHaveCount(0)

  const bar = page.getByRole("img", { name: "Bar chart", exact: true })
  await bar.focus()
  await page.keyboard.press("ArrowRight")
  const tooltip = page.getByRole("status").filter({ hasText: "Mobile visits" })
  await expect(tooltip).toBeVisible()

  const result = await new AxeBuilder({ page })
    .include('[aria-label$="live preview"]')
    .include('[data-slot="chart-tooltip-content"]')
    .disableRules(["heading-order"])
    .analyze()

  expect(result.violations).toEqual([])
  await page.screenshot({ path: testInfo.outputPath("ark-chart-tooltip.png") })
  await page.keyboard.press("Escape")
  await expect(tooltip).toBeHidden()
})
