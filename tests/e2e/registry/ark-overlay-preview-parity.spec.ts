import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

const previewSelector = '[aria-label$="live preview"]'

test("Ark Button uses the same action as Base UI", async ({ page }) => {
  await openPreview(page, "ark-ui/button")
  await expect(
    page.locator(previewSelector).getByRole("button", { name: "Reserve kit" }),
  ).toBeEnabled()
})

test("Ark Command searches grouped options and restores focus", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/command")
  const preview = page.locator(previewSelector).first()
  await expect(preview.getByRole("button")).toHaveCount(1)
  const trigger = preview.getByRole("button", { name: /Open Command Palette/ })
  await trigger.click()

  const dialog = page.getByRole("dialog", { name: "Command palette" })
  const input = dialog.getByRole("combobox", { name: "Search station tools" })
  await expect(input).toBeFocused()
  await expect(dialog.getByRole("group", { name: "Suggestions" })).toBeVisible()
  await expect(dialog.getByRole("group", { name: "Commands" })).toBeVisible()
  await expect(
    dialog.getByRole("button", { name: "Close", exact: true }),
  ).toBeVisible()
  await expect(dialog.locator('[data-slot="command-footer"]')).toBeVisible()

  await input.fill("no matching station 7462")
  await expect(dialog.locator('[data-slot="command-empty"]')).toBeVisible()
  await input.fill("Field notebook")
  await expect(dialog.getByRole("option")).toHaveCount(1)
  await input.press("ArrowDown")
  await input.press("Enter")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

for (const [slug, name] of [
  ["dialog", "Open Dialog"],
  ["sheet", "Open Sheet"],
] as const) {
  test(`Ark ${slug} places Close at the top right`, async ({ page }) => {
    await openPreview(page, `ark-ui/${slug}`)
    await page.getByRole("button", { name, exact: true }).click()
    const popup = page.getByRole("dialog")
    const close = popup.getByRole("button", { name: "Close", exact: true })

    await expect(close).toBeVisible()
    await expect(close).toHaveCSS("position", "absolute")

    const [popupBox, closeBox] = await Promise.all([
      popup.boundingBox(),
      close.boundingBox(),
    ])

    if (!popupBox || !closeBox) throw new Error("Missing overlay layout")

    expect(closeBox.y).toBeLessThan(popupBox.y + closeBox.height)
    expect(closeBox.x + closeBox.width).toBeGreaterThan(
      popupBox.x + popupBox.width - closeBox.width,
    )
  })
}

test("Ark OTP starts blank and advances through six named inputs", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/otp-field")

  const fields = page
    .locator(previewSelector)
    .getByRole("textbox", { name: /Character \d of 6/ })

  await expect(fields).toHaveCount(6)
  await expect(fields.first()).not.toHaveAttribute("placeholder", /\S/)
  await fields.first().click()
  await page.keyboard.type("123456")

  for (const [index, character] of ["1", "2", "3", "4", "5", "6"].entries()) {
    await expect(fields.nth(index)).toHaveValue(character)
  }
})

test("Ark Pagination starts with the Base UI page window and Next changes page", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/pagination")
  const preview = page.locator(previewSelector)
  await expect(
    preview
      .locator('[data-slot="pagination-link"]')
      .filter({ hasText: /^\d+$/ }),
  ).toHaveText(["1", "2", "3"])
  await expect(
    preview.locator('[data-slot="pagination-ellipsis"]'),
  ).toBeVisible()
  await expect(
    preview.getByRole("button", { name: /^Page 2/i }),
  ).toHaveAttribute("aria-current", "page")
  await preview.getByRole("button", { name: "Go to next page" }).click()
  await expect(
    preview.getByRole("button", { name: /^Page 3/i }),
  ).toHaveAttribute("aria-current", "page")
})

test("Ark Toast previews default and status notifications", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/toast")
  const preview = page.locator(previewSelector)
  await preview.getByRole("button", { name: "Default Toast" }).click()
  const toast = page.locator('[data-slot="toast-root"]')
  const defaultToast = toast.filter({ hasText: "Field visit reserved" })
  await expect(defaultToast).toBeVisible()
  await preview.getByRole("button", { name: "Success Toast" }).click()
  const successToast = toast.filter({ hasText: "Success notification" })
  await expect(successToast).toBeVisible()
  await expect
    .poll(async () => {
      const [newer, older] = await Promise.all([
        successToast.boundingBox(),
        defaultToast.boundingBox(),
      ])

      return newer && older ? newer.y - older.y : 0
    })
    .toBeGreaterThan(0)
  await successToast
    .getByRole("button", { name: "Dismiss notification" })
    .click()
  await expect(successToast).toBeHidden()
  await toast.getByRole("button", { name: "Dismiss notification" }).click()
  await expect(toast).toBeHidden()

  for (const type of ["Success", "Error", "Info", "Warning"]) {
    await preview.getByRole("button", { name: `${type} Toast` }).click()
    await expect(
      toast.locator(`[data-toast-type="${type.toLowerCase()}"]`),
    ).toBeVisible()
    await toast.getByRole("button", { name: "Dismiss notification" }).click()
    await expect(toast).toBeHidden()
  }
})

test("Ark Toast places an anchored notification beside its trigger", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/toast")
  const button = page.getByRole("button", { name: "Anchored Toast" })
  await button.click()

  const toast = page.locator('[data-slot="toast-root"]').filter({
    hasText: "Field visit reserved",
  })

  await expect(toast).toBeVisible()
  await expect(toast).toBeInViewport()
  await expect
    .poll(async () => {
      const [anchor, popup] = await Promise.all([
        button.boundingBox(),
        toast.boundingBox(),
      ])

      if (!anchor || !popup) return Infinity

      return Math.min(
        Math.abs(popup.y - anchor.y - anchor.height),
        Math.abs(anchor.y - popup.y - popup.height),
      )
    })
    .toBeLessThan(16)
  await toast.getByRole("button", { name: "Dismiss notification" }).click()
  await expect(toast).toBeHidden()
})

test("Ark Toolbar mirrors the formatting controls and keeps arrow navigation", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/toolbar")
  const toolbar = page.locator(previewSelector).getByRole("toolbar")
  const left = toolbar.getByRole("radio", { name: "Align left" })
  const center = toolbar.getByRole("radio", { name: "Align center" })
  await expect(left).toBeChecked()
  await left.focus()
  await left.press("ArrowRight")
  await expect(center).toBeFocused()
  await center.press("Space")
  await expect(center).toBeChecked()
  await expect(left).not.toBeChecked()
  const right = toolbar.getByRole("radio", { name: "Align right" })
  const currency = toolbar.getByRole("button", { name: "Format as currency" })
  await center.press("ArrowRight")
  await expect(right).toBeFocused()
  await right.press("ArrowRight")
  await expect(currency).toBeFocused()
  await expect(
    toolbar.getByRole("button", { name: "Format as percent" }),
  ).toBeVisible()
  await expect(
    toolbar.getByRole("combobox", { name: "Select font" }),
  ).toBeVisible()
  await expect(toolbar.getByRole("button", { name: "Save" })).toBeVisible()
})
