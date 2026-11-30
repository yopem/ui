import { expect, test } from "@playwright/test"

import { openDocsPage } from "./helpers"

test("Ark Command uses consumer hosts for the input, list, and options", async ({
  page,
}) => {
  await openDocsPage(page, "/components/ark-ui/command")
  const preview = page.locator('[aria-label$="live preview"]').first()
  const trigger = preview.getByRole("button", { name: /Open Command Palette/ })
  await trigger.click()
  const dialog = page.getByRole("dialog", { name: "Command palette" })
  const input = dialog.getByRole("combobox", { name: "Search station tools" })
  await expect(
    dialog.locator(
      'input[data-slot="command-input"][data-command-preview-search]',
    ),
  ).toBeFocused()

  const list = dialog
    .getByRole("listbox", { name: "Station tools" })
    .and(dialog.locator('ul[data-slot="command-list"]'))

  await expect(list).toBeVisible()

  const listId = await input.getAttribute("aria-controls")
  expect(listId).toBeTruthy()
  await expect(list).toHaveAttribute("id", listId ?? "")
  await input.fill("Field notebook")

  const option = list
    .getByRole("option", { name: /Field notebook/ })
    .and(dialog.locator('li[data-slot="command-item"]'))

  await expect(option).toBeVisible()
  await input.press("ArrowDown")

  const optionId = await option.getAttribute("id")
  expect(optionId).toBeTruthy()
  await expect(input).toHaveAttribute("aria-activedescendant", optionId ?? "")
  await input.press("Enter")
  await expect(dialog).toBeHidden()
})
