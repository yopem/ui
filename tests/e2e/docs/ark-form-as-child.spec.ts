import { expect, test } from "@playwright/test"

import { openDocsPage } from "./helpers"

test("Ark Checkbox submits both default and consumer-supplied inputs", async ({
  page,
}) => {
  await openDocsPage(page, "/components/ark-ui/checkbox")
  const preview = page.locator('[aria-label$="live preview"]').first()

  const defaultCheckbox = preview.getByRole("checkbox", {
    name: "Include a printed trail map",
  })

  const customCheckbox = preview.getByRole("checkbox", {
    name: "Include a compass",
  })

  const customRoot = preview.locator(
    'label[data-compass-choice][data-slot="checkbox"]',
  )

  await expect(customRoot.getByRole("checkbox")).toHaveCount(1)
  await defaultCheckbox.press("Space")
  await customCheckbox.press("Space")
  await expect(customCheckbox).toBeChecked()
  await expect(customRoot).toHaveAttribute("data-state", "checked")
  await preview.getByRole("button", { name: "Save equipment" }).click()
  await expect(preview.getByRole("status")).toHaveText("map, compass")
})
