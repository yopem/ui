import { expect, test } from "@playwright/test"

test("Ark menu positions its default popup in the viewport", async ({
  page,
}) => {
  await page.goto("/components/ark-ui/group")
  const trigger = page.getByRole("button", { name: "Menu", exact: true })
  await trigger.click()

  const archive = page.getByRole("menuitem", { name: "Archive", exact: true })
  await expect(archive).toBeInViewport()
  await archive.click()
  await expect(archive).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("Ark context menu slots checkbox and submenu content into consumer elements", async ({
  page,
}) => {
  await page.goto("/components/ark-ui/context-menu")
  const trigger = page.getByText("Right-click a field note", { exact: true })
  await trigger.click({ button: "right" })

  const pin = page.getByRole("menuitemcheckbox", { name: "Pin note" })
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
