import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

test("Ark menu positions its default popup in the viewport", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/group")
  const trigger = page.getByRole("button", { name: "Menu", exact: true })
  const archive = page.getByRole("menuitem", { name: "Archive", exact: true })
  await expect(archive).toBeHidden()
  await trigger.click()

  await expect(archive).toBeInViewport()
  await archive.click()
  await expect(archive).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("Ark context menu slots checkbox and submenu content into consumer elements", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/context-menu")
  const trigger = page.getByText("Right-click a field note", { exact: true })
  const pin = page.getByRole("menuitemcheckbox", { name: "Pin note" })
  await expect(pin).toBeHidden()
  await trigger.click({ button: "right" })
  await expect(pin).toBeInViewport()
  await expect(pin).toHaveAttribute("data-slot", "context-menu-checkbox-item")
  await expect(pin).toHaveAttribute("data-preview-option", "pin")
  await expect(pin).not.toBeChecked()
  await pin.click()
  await expect(pin).toBeChecked()

  const move = page.getByRole("menuitem", { name: "Move note" })
  await expect(move).toHaveAttribute("data-preview-option", "move")
  await move.hover()
  const submenu = page.locator('[data-slot="context-menu-sub-content"]')
  await expect(submenu).toHaveAttribute("data-preview-surface", "move")
  await submenu.getByRole("menuitem", { name: "Field notes" }).click()
  await expect(submenu).toBeHidden()
})
