import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

for (const provider of ["base-ui", "ark-ui"] as const) {
  const prefix = provider === "base-ui" ? "" : "ark-ui/"

  test(`${provider} label focuses its email input`, async ({ page }) => {
    await openPreview(page, `${prefix}label`)
    const preview = page.locator('[aria-label$="live preview"]').first()
    const input = preview.getByRole("textbox", { name: "Email address" })

    await preview.getByText("Email address", { exact: true }).click()
    await expect(input).toBeFocused()
    await input.fill("nora@example.com")
    await expect(input).toHaveValue("nora@example.com")
  })

  test(`${provider} sidebar expands inside the demo @a11y`, async ({
    page,
  }, testInfo) => {
    await openPreview(page, `${prefix}sidebar`)
    const preview = page.locator('[aria-label$="live preview"]').first()
    const workspace = preview.getByRole("region", { name: "Station workspace" })
    const toggle = workspace.getByRole("button", { name: "Toggle Sidebar" })
    const records = page.getByRole("button", { name: "Station records" })
    const mobile = testInfo.project.name === "mobile-chromium"

    await expect(toggle).toBeVisible()

    if (mobile) {
      await expect(records).toBeHidden()
      await toggle.press("Enter")
      const dialog = page.getByRole("dialog", { name: "Sidebar" })
      await expect(records).toBeVisible()
      await records.click()
      await expect(records).toHaveAttribute("aria-pressed", "true")

      const result = await new AxeBuilder({ page })
        .include('[role="dialog"]')
        .analyze()

      expect(result.violations).toEqual([])
      await page.keyboard.press("Escape")
      await expect(dialog).toBeHidden()
      await expect(
        workspace.getByText("Station records", { exact: true }),
      ).toBeVisible()

      return
    }

    const sidebar = preview.locator('[data-slot="sidebar"]').first()
    const sidebarContainer = sidebar.locator('[data-slot="sidebar-container"]')
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await expect(records).toBeVisible()
    const bounds = await preview.boundingBox()
    const panel = await sidebarContainer.boundingBox()
    expect(bounds).not.toBeNull()
    expect(panel).not.toBeNull()

    if (!bounds || !panel) throw new Error("The sidebar preview has no bounds.")

    expect(panel.x).toBeGreaterThanOrEqual(bounds.x)
    expect(panel.y).toBeGreaterThanOrEqual(bounds.y)
    expect(panel.y + panel.height).toBeLessThanOrEqual(bounds.y + bounds.height)
    await toggle.press("Enter")
    await expect(sidebar).toHaveAttribute("data-state", "collapsed")
    await toggle.click()
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await records.click()
    await expect(
      workspace.getByText("Station records", { exact: true }),
    ).toBeVisible()
  })
}
