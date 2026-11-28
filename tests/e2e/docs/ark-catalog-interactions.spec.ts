import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { openDocsPage } from "./helpers"

test("Ark Select changes its value with the keyboard", async ({ page }) => {
  await openDocsPage(page, "/components/ark-ui/select")
  const trigger = page.getByRole("combobox", { name: "Select equipment" })
  await trigger.press("Enter")
  const popup = page.getByRole("listbox")
  await expect(popup).toBeVisible()
  await expect(
    popup.getByRole("option", { name: "Birdwatching" }),
  ).toHaveAttribute("aria-selected", "true")
  await expect(popup).toBeFocused()
  await popup.press("ArrowDown")
  await popup.press("Enter")
  await expect(popup).toBeHidden()
  await expect(trigger).toContainText("Audio recording")
  await expect(trigger).toBeFocused()
})

test("@a11y Ark Dialog has no accessibility violations when open", async ({
  page,
}, testInfo) => {
  await openDocsPage(page, "/components/ark-ui/dialog")
  const trigger = page.getByRole("button", { name: "Open Dialog", exact: true })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Edit reservation" })
  await expect(dialog).toBeVisible()

  const results = await new AxeBuilder({ page })
    .include('[role="dialog"]')
    .analyze()

  expect(results.violations).toEqual([])
  await page.screenshot({ path: testInfo.outputPath("ark-dialog.png") })
})

test("Ark Menu exposes disabled options and toggles checked state", async ({
  page,
}) => {
  await openDocsPage(page, "/components/ark-ui/menu")

  const trigger = page.getByRole("button", {
    name: "Field recording actions",
    exact: true,
  })

  await trigger.click()
  await expect(
    page.getByRole("menuitem", { name: "Download recording" }),
  ).toBeDisabled()
  const pin = page.getByRole("menuitemcheckbox", { name: "Pin recording" })
  await expect(pin).not.toBeChecked()
  await expect(pin).toBeInViewport()
  await pin.click()

  await expect(pin).toBeChecked()
})
