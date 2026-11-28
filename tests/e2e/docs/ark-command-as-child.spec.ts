import { expect, test } from "@playwright/test"

import { openDocsPage } from "./helpers"

test("Ark Command uses consumer hosts for the input, list, and options", async ({
  page,
}) => {
  await openDocsPage(page, "/components/ark-ui/command")
  const preview = page.locator('[aria-label$="live preview"]').first()
  await preview.getByRole("button", { name: "Open command menu" }).click()
  const dialog = page.getByRole("dialog", { name: "Commands" })
  const input = dialog.getByRole("combobox", { name: "Search commands" })
  await expect(input).toHaveAttribute("data-command-preview-search", "")
  await expect(input).toHaveAttribute("data-slot", "command-input")
  await expect(
    dialog.locator('[data-slot="command-input-wrapper"]'),
  ).toHaveCount(0)
  const list = dialog.locator('ul[data-slot="command-list"]')
  await expect(list).toBeVisible()
  const listId = await input.getAttribute("aria-controls")
  expect(listId).toBeTruthy()
  await expect(list).toHaveAttribute("id", listId ?? "")
  await input.fill("field")
  await expect(dialog.locator('li[data-slot="command-item"]')).toHaveCount(1)
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(dialog).toBeHidden()
  await expect(preview.getByRole("status")).toHaveText("View field records")
})
