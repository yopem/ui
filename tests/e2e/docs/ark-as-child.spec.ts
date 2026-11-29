import { expect, test } from "@playwright/test"

import { openDocsPage } from "./helpers"

test("Ark Button delegates its props to a native link", async ({ page }) => {
  await openDocsPage(page, "/components/ark-ui/codeblock")
  const preview = page.locator('[aria-label$="live preview"]').first()
  const link = preview.getByRole("link", { name: "Download" })
  await expect(link).toHaveAttribute("data-slot", "button")
  await expect(link).toHaveAttribute("href", /^data:text\/typescript;/)
  await link.focus()

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    link.press("Enter"),
  ])

  expect(download.suggestedFilename()).toBe("route.ts")
})

test("Ark Accordion delegates state and keyboard events to its child hosts", async ({
  page,
}) => {
  await openDocsPage(page, "/components/ark-ui/accordion")
  const preview = page.locator('[aria-label$="live preview"]').first()
  const trigger = preview.getByRole("button", { name: "What can I borrow?" })
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(trigger.locator("button")).toHaveCount(0)
  await trigger.focus()
  await trigger.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(
    preview.locator('section[data-slot="accordion-panel"]').first(),
  ).toBeVisible()
})
