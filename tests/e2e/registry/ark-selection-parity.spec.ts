import type { Locator } from "@playwright/test"

import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

async function visibleWidth(locator: Locator) {
  await expect(locator).toBeVisible()

  return locator.evaluate((element) => element.getBoundingClientRect().width)
}

for (const [slug, name] of [
  ["autocomplete", "Search items"],
  ["combobox", "Select equipment"],
]) {
  test(`Ark ${slug} matches Base UI width and supports keyboard selection`, async ({
    page,
  }) => {
    const input = page.getByRole("combobox", { name, exact: true })

    const inputControl = page
      .locator("[data-slot='input-control']")
      .filter({ has: input })

    const option = page.getByRole("option", { name: "Binoculars" })

    await openPreview(page, slug)
    const baseWidth = await visibleWidth(inputControl)
    await input.fill("binoc")
    await option.hover()

    const highlight = await option.evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    )

    await openPreview(page, `ark-ui/${slug}`)
    await expect
      .poll(() => visibleWidth(inputControl))
      .toBeCloseTo(baseWidth, 0)

    await input.fill("binoc")
    await option.hover()
    await expect(option).toHaveCSS("background-color", highlight)
    expect(await visibleWidth(page.getByRole("listbox"))).toBeCloseTo(
      baseWidth,
      -1,
    )
    await input.press("ArrowDown")
    await input.press("Enter")
    await expect(input).toHaveValue("Binoculars")
    await expect(page.getByRole("listbox")).toBeHidden()
  })
}

test("Ark Card Select fills its field and supports selection", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/card")
  const trigger = page.getByRole("combobox")
  const field = page.locator("[data-slot='field']").filter({ has: trigger })
  await expect
    .poll(() => visibleWidth(trigger))
    .toBeCloseTo(await visibleWidth(field), 0)
  await trigger.click()
  await page.getByRole("option", { name: "Trail mapping" }).click()
  await expect(trigger).toContainText("Trail mapping")
})

test("Ark Select shows a valid trigger and a solid selected option", async ({
  page,
}) => {
  const trigger = page.getByRole("combobox", { name: "Select equipment" })
  await openPreview(page, "select")

  const border = await trigger.evaluate(
    (element) => getComputedStyle(element).borderTopColor,
  )

  await trigger.click()
  const selected = page.getByRole("option", { name: "Birdwatching" })

  const selectedFill = await selected.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  )

  await openPreview(page, "ark-ui/select")
  await expect(trigger).not.toHaveAttribute("aria-invalid", "true")
  await expect(trigger).toHaveCSS("border-top-color", border)
  await trigger.click()
  await expect(selected).toHaveAttribute("aria-selected", "true")
  await expect(selected).toHaveCSS("background-color", selectedFill)
  await page.keyboard.press("Escape")
  await expect(page.getByRole("listbox")).toBeHidden()
  await expect(trigger).toBeFocused()
})

for (const [provider, slug] of [
  ["Base UI", "checkbox"],
  ["Ark UI", "ark-ui/checkbox"],
] as const) {
  test(`${provider} Checkbox preview exposes one control and no disclosure`, async ({
    page,
  }) => {
    await openPreview(page, slug)

    const label = "Include a printed trail map"
    const preview = page.locator('[aria-label$="live preview"]').first()
    const checkbox = preview.getByRole("checkbox", { name: label, exact: true })

    await expect(checkbox).toBeVisible()
    await expect(preview.getByRole("checkbox")).toHaveCount(1)
    await expect(preview.getByRole("button")).toHaveCount(0)
    await expect(checkbox).not.toBeChecked()
    await preview.getByText(label, { exact: true }).click()
    await expect(checkbox).toBeChecked()
    await checkbox.press("Space")
    await expect(checkbox).not.toBeChecked()
    await expect(checkbox).toBeFocused()
  })
}

for (const [slug, role] of [
  ["checkbox-group", "checkbox"],
  ["radio-group", "radio"],
] as const) {
  test(`Ark ${slug} aligns labels and tracks selection`, async ({ page }) => {
    await openPreview(page, `ark-ui/${slug}`)
    const first = page.getByRole(role, { name: "Birdwatching" })
    const second = page.getByRole(role, { name: "Audio recording" })
    const secondLabel = page.getByText("Audio recording", { exact: true })

    const row = page
      .locator(`label[data-slot='${role}']`)
      .filter({ has: second })

    const control = row.locator("[data-part$='control']")
    const indicator = row.locator(`[data-slot='${role}-indicator']`)
    const controlBox = await control.boundingBox()
    const labelBox = await secondLabel.boundingBox()
    expect(controlBox).not.toBeNull()
    expect(labelBox).not.toBeNull()

    if (controlBox && labelBox) {
      expect(labelBox.x).toBeGreaterThan(controlBox.x + controlBox.width)
      expect(labelBox.y + labelBox.height / 2).toBeCloseTo(
        controlBox.y + controlBox.height / 2,
        -1,
      )
    }

    await expect(first).toBeChecked()
    await expect(second).not.toBeChecked()
    await expect(indicator).toBeHidden()

    if (role === "radio") {
      await first.press("ArrowDown")
      await expect(second).toBeFocused()
      await expect(first).not.toBeChecked()
    } else {
      await secondLabel.click()
      await expect(first).toBeChecked()
    }

    await expect(second).toBeChecked()
    await expect(indicator).toBeVisible()
  })
}
