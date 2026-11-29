import { expect, test } from "@playwright/test"

import { openDocsPage } from "./helpers"

test("Ark Checkbox submits both default and consumer-supplied inputs", async ({
  page,
}) => {
  await openDocsPage(page, "/components/ark-ui/checkbox")
  const preview = page.locator('[aria-label$="live preview"]').first()
  await preview.getByRole("button", { name: "Show form example" }).click()
  const form = preview.getByRole("form", { name: "Equipment choices" })

  const defaultCheckbox = form.getByRole("checkbox", {
    name: "Include a printed trail map",
  })

  const customCheckbox = form.getByRole("checkbox", {
    name: "Include a compass",
  })

  const customRoot = form.locator(
    'label[data-compass-choice][data-slot="checkbox"]',
  )

  await expect(customRoot.getByRole("checkbox")).toHaveCount(1)
  await defaultCheckbox.press("Space")
  await customCheckbox.press("Space")
  await expect(customCheckbox).toBeChecked()
  await expect(customRoot).toHaveAttribute("data-state", "checked")
  await form.getByRole("button", { name: "Save equipment" }).click()
  await expect(form.getByRole("status")).toHaveText("map, compass")
})
