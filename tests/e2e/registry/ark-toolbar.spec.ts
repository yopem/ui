import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

test.beforeEach(async ({ page }) => {
  await openPreview(page, "ark-ui/toolbar")
  await expect(
    page.getByRole("toolbar", { name: "Record actions" }),
  ).toBeHidden()
  await expect(page.getByRole("toolbar", { name: "Record views" })).toBeHidden()
  await page.getByText("More toolbar examples", { exact: true }).press("Enter")
  await expect(
    page.getByRole("toolbar", { name: "Record actions" }),
  ).toBeVisible()
  await expect(
    page.getByRole("toolbar", { name: "Record views" }),
  ).toBeVisible()
})

test("Ark toolbar has one command tab stop and keeps native input and link behavior", async ({
  page,
}) => {
  const toolbar = page.getByRole("toolbar", { name: "Record actions" })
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
  const vertical = page.getByRole("toolbar", { name: "Record views" })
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

  const horizontal = page.getByRole("toolbar", { name: "Record actions" })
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
