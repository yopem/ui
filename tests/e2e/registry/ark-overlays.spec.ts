import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

const modalPreviews = [
  {
    slug: "dialog",
    triggerName: "Open Dialog",
    title: "Edit reservation",
    field: "Name",
  },
  {
    slug: "sheet",
    triggerName: "Open Sheet",
    title: "Edit field visit",
    field: "Name",
  },
  { slug: "drawer", triggerName: "Open drawer", title: "Station updates" },
]

for (const { slug, triggerName, title, field } of modalPreviews) {
  test(`Ark ${slug} names its modal and returns focus after dismissal`, async ({
    page,
  }) => {
    await openPreview(page, `ark-ui/${slug}`)
    const trigger = page.getByRole("button", { name: triggerName, exact: true })
    const dialog = page.getByRole("dialog", { name: title })
    await expect(dialog).toBeHidden()
    await trigger.focus()
    await page.keyboard.press("Enter")

    const close = dialog.getByRole("button", { name: "Close", exact: true })
    await expect(dialog).toBeVisible()
    await expect(dialog).toHaveAttribute("aria-modal", "true")
    await expect(dialog).toHaveAccessibleDescription(/\S/)
    await expect(page.locator(`[data-slot="${slug}-backdrop"]`)).toBeVisible()
    await expect(
      field ? dialog.getByRole("textbox", { name: field }) : close,
    ).toBeFocused()
    await page.keyboard.press("Shift+Tab")
    await expect(dialog.locator(":focus")).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()

    await trigger.click()
    await close.click()
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })
}

test("Ark drawer follows a drag and closes when released past its edge", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/drawer")
  const trigger = page.getByRole("button", { name: "Open drawer" })
  await trigger.click()
  const drawer = page.getByRole("dialog", { name: "Station updates" })
  const bar = drawer.locator('[data-slot="drawer-bar"]')
  await expect(bar).toBeVisible()
  await bar.hover()
  const barBox = await bar.boundingBox()
  const drawerBox = await drawer.boundingBox()

  if (!barBox || !drawerBox) throw new Error("Drawer has no layout box")

  const x = barBox.x + barBox.width / 2
  const y = barBox.y + barBox.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x, y + drawerBox.height * 0.75, { steps: 8 })
  await expect
    .poll(async () => (await drawer.boundingBox())?.y)
    .toBeGreaterThan(drawerBox.y)
  await page.mouse.up()
  await expect(drawer).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("Ark alert dialog keeps focus on a safe action and ignores outside pointers", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/alert-dialog")

  const trigger = page.getByRole("button", {
    name: "Delete field note",
    exact: true,
  })

  await trigger.click()

  const dialog = page.getByRole("alertdialog", {
    name: "Delete this field note?",
  })

  const close = dialog.getByRole("button", { name: "Close", exact: true })
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAccessibleDescription(/\S/)
  await expect(close).toBeFocused()

  const actionIds = await dialog
    .getByRole("button")
    .evaluateAll((buttons) => buttons.map(({ id }) => id).filter(Boolean))

  expect(new Set(actionIds).size).toBe(actionIds.length)
  await page.mouse.click(8, 8)
  await expect(dialog).toBeVisible()
  await close.click()
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("Ark popover focuses its form and restores focus on Escape", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/popover")
  const trigger = page.getByRole("button", { name: "Open Popover" })
  await trigger.click()

  const dialog = page.getByRole("dialog", { name: "Review the trail map" })
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAttribute("data-slot", "popover-popup")
  await expect(dialog).toHaveAttribute("data-preview-surface", "trail-map")
  await expect(dialog.locator('[data-slot="popover-viewport"]')).toHaveCount(0)
  await expect(dialog).toHaveAccessibleDescription(/\S/)
  await expect(
    dialog.getByRole("textbox", { name: "Send feedback" }),
  ).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("Ark preview card stays open when the pointer enters its content", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/preview-card")
  const trigger = page.getByRole("button", { name: "Willow Creek field notes" })
  const card = page.locator('[data-slot="preview-card-content"]')
  await expect(card).toBeHidden()
  await trigger.hover()
  await expect(
    card.getByRole("heading", { name: "Willow Creek field notes" }),
  ).toBeVisible()
  await expect(card.locator('[data-slot="preview-card-arrow"]')).toBeVisible()
  await card.hover()
  await expect(card).toBeVisible()
  await page.mouse.move(0, 0)
  await expect(card).toBeHidden()
})

test("Ark tooltip describes its trigger on keyboard focus and closes on Escape", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/tooltip")

  const preview = page.getByRole("group", {
    name: "Helpful hint on hover live preview",
  })

  const trigger = preview.getByRole("button", { name: "Hover me" })
  const tooltip = page.getByRole("tooltip")

  await preview.scrollIntoViewIfNeeded()
  await expect(trigger).toBeInViewport({ ratio: 1 })
  await preview.focus()
  await expect(preview).toBeFocused()
  await expect(tooltip).toBeHidden()

  await page.keyboard.press("Tab")
  await expect(trigger).toBeFocused()
  await expect(tooltip).toBeVisible()
  await expect(tooltip.locator('[data-slot="tooltip-arrow"]')).toBeVisible()
  await expect(trigger).toHaveAttribute("aria-describedby", /\S/)
  await expect(trigger).toHaveAccessibleDescription(/\S/)
  await page.keyboard.press("Escape")
  await expect(tooltip).toBeHidden()
  await expect(trigger).toBeFocused()
})
