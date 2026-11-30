import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

test.beforeEach(async ({ page }) => {
  await openPreview(page, "ark-ui/toolbar")
})

test("Ark Toolbar preview supports alignment and number format toggles", async ({
  page,
}) => {
  const preview = page.getByLabel("Formatting controls live preview", {
    exact: true,
  })

  const toolbar = preview.getByRole("toolbar", { name: "Format table cells" })
  const left = toolbar.getByRole("radio", { name: "Align left" })
  const center = toolbar.getByRole("radio", { name: "Align center" })
  const right = toolbar.getByRole("radio", { name: "Align right" })
  const currency = toolbar.getByRole("button", { name: "Format as currency" })
  const percent = toolbar.getByRole("button", { name: "Format as percent" })

  await expect(preview.getByRole("toolbar")).toHaveCount(1)
  await expect(
    preview.getByText("More toolbar examples", { exact: true }),
  ).toHaveCount(0)
  await expect(left).toBeChecked()

  const idleBackground = await center.evaluate(
    (button) => getComputedStyle(button).backgroundColor,
  )

  await expect(left).not.toHaveCSS("background-color", idleBackground)
  await center.click()
  await expect(center).toBeChecked()
  await expect(left).not.toBeChecked()
  await center.press("ArrowRight")
  await expect(right).toBeFocused()
  await right.press("Space")
  await expect(right).toBeChecked()
  await expect(center).not.toBeChecked()
  await expect(right).not.toHaveCSS("background-color", idleBackground)
  await right.press("ArrowRight")
  await expect(currency).toBeFocused()
  await expect(currency).toHaveAttribute("aria-pressed", "false")
  await expect(percent).toHaveAttribute("aria-pressed", "false")
  await currency.press("Space")
  await expect(currency).toHaveAttribute("aria-pressed", "true")
  await expect(currency).not.toHaveCSS("background-color", idleBackground)
  await percent.click()
  await expect(percent).toHaveAttribute("aria-pressed", "true")
  await expect(currency).toHaveAttribute("aria-pressed", "false")
  await percent.press("Enter")
  await expect(percent).toHaveAttribute("aria-pressed", "false")
  await expect(right).toBeChecked()
  await expect(
    toolbar.getByRole("combobox", { name: "Select font" }),
  ).toBeVisible()
  await expect(toolbar.getByRole("button", { name: "Save" })).toBeVisible()
})

test("Ark Toolbar selects a font by pointer and keyboard", async ({ page }) => {
  const toolbar = page.getByRole("toolbar", { name: "Format table cells" })
  const font = toolbar.getByRole("combobox", { name: "Select font" })
  const options = page.getByRole("listbox")

  await expect(font).toHaveText("Geist Sans")
  await font.click()
  await expect(options).toBeVisible()
  await options.getByRole("option", { name: "Geist Mono" }).click()
  await expect(options).toBeHidden()
  await expect(font).toHaveText("Geist Mono")
  await expect(font).toBeFocused()

  await font.press("ArrowDown")
  await expect(options).toBeFocused()
  await page.keyboard.press("End")
  await page.keyboard.press("Enter")
  await expect(options).toBeHidden()
  await expect(font).toHaveText("Georgia")
  await expect(font).toBeFocused()
})

test("Ark toolbar has one command tab stop and keeps native input and link behavior", async ({
  page,
}) => {
  const fixture = page.getByLabel("Record toolbars live preview")
  const toolbar = fixture.getByRole("toolbar", { name: "Record actions" })
  const edit = toolbar.getByRole("group", { name: "Edit" })
  const undo = edit.getByRole("button", { name: "Undo" })
  const redo = edit.getByRole("button", { name: "Redo" })
  const save = toolbar.getByRole("button", { name: "Save" })
  const link = toolbar.getByRole("link", { name: "Record shortcut" })
  const input = toolbar.getByRole("textbox", { name: "Record name" })

  const publish = toolbar.getByRole("link", { name: "Publish" })

  await expect(redo).toBeDisabled()
  await expect(publish).toBeDisabled()
  await expect(publish).toHaveJSProperty("tabIndex", -1)
  await publish.focus()
  await page.keyboard.press("Enter")
  await expect(page).not.toHaveURL(/#record-views$/)
  await expect(undo).toHaveJSProperty("tabIndex", 0)
  await input.focus()
  await page.keyboard.press("Shift+Tab")
  await expect(undo).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(save).toBeFocused()
  await page.keyboard.press("End")
  await expect(link).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(undo).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(undo).toBeFocused()
  await page.keyboard.press("End")
  await page.keyboard.press("Home")
  await expect(undo).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("Tab")
  await expect(input).toBeFocused()
  await input.fill("Field notes")
  await page.keyboard.press("Home")
  await page.keyboard.press("ArrowRight")
  await page.keyboard.type("-")
  await expect(input).toHaveValue("F-ield notes")
  await page.keyboard.press("Shift+Tab")
  await expect(save).toBeFocused()

  await save.evaluate((element) => element.setAttribute("disabled", ""))
  await input.focus()
  await page.keyboard.press("Shift+Tab")
  await expect(undo).toBeFocused()
  await page.keyboard.press("End")
  await expect(link).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page).toHaveURL(/#record-actions$/)
})

test("Ark toolbar follows vertical orientation and inherited RTL direction", async ({
  page,
}) => {
  const fixture = page.getByLabel("Record toolbars live preview")
  const vertical = fixture.getByRole("toolbar", { name: "Record views" })
  const list = vertical.getByRole("button", { name: "List view" })
  const grid = vertical.getByRole("button", { name: "Grid view" })

  await expect(vertical).toHaveAttribute("aria-orientation", "vertical")
  await expect(grid).toHaveJSProperty("tabIndex", -1)
  await list.focus()
  await page.keyboard.press("ArrowRight")
  await expect(list).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(grid).toBeFocused()
  await page.keyboard.press("ArrowUp")
  await expect(list).toBeFocused()

  const horizontal = fixture.getByRole("toolbar", { name: "Record actions" })
  await horizontal.evaluate((element) =>
    element.parentElement?.setAttribute("dir", "rtl"),
  )
  const undo = horizontal.getByRole("button", { name: "Undo" })
  await undo.focus()
  await page.keyboard.press("ArrowLeft")
  await expect(horizontal.getByRole("button", { name: "Save" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(undo).toBeFocused()
})
