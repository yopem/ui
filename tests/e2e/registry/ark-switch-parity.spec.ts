import type { Locator } from "@playwright/test"

import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

function readGeometry(thumb: Locator) {
  return thumb.evaluate((element) => {
    const track = element.parentElement

    if (!track) throw new Error("Switch thumb has no track")

    const trackRect = track.getBoundingClientRect()
    const thumbRect = element.getBoundingClientRect()

    return {
      trackWidth: trackRect.width,
      trackHeight: trackRect.height,
      thumbWidth: thumbRect.width,
      thumbHeight: thumbRect.height,
      thumbX: thumbRect.x - trackRect.x,
      thumbY: thumbRect.y - trackRect.y,
    }
  })
}

test("Ark Switch matches Base track, thumb, and label geometry", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" })

  const preview = page.locator('[aria-label$="live preview"]').first()

  const control = preview.getByRole("switch", {
    name: "Trail condition alerts",
  })

  const thumb = preview.locator('[data-slot="switch-thumb"]').first()
  const label = preview.getByText("Trail condition alerts", { exact: true })
  const sizes = []

  for (const slug of ["switch", "ark-ui/switch"]) {
    await openPreview(page, slug)
    await expect(thumb).toBeVisible()
    await expect(label).toBeVisible()
    await page.waitForFunction(() => document.fonts.status === "loaded")
    await expect(control).not.toBeChecked()
    const off = await readGeometry(thumb)

    const labelSize = await label.evaluate((element) => {
      const { width, height } = element.getBoundingClientRect()

      return { width, height }
    })

    await expect(async () => {
      if (!(await control.isChecked())) await control.press("Space")
      expect(await control.isChecked()).toBe(true)
    }).toPass({ timeout: 5000 })
    await expect
      .poll(async () => (await readGeometry(thumb)).thumbX)
      .toBeGreaterThan(off.thumbX)
    const on = await readGeometry(thumb)

    sizes.push({ off, on, label: labelSize })
  }

  await testInfo.attach("switch-geometry", {
    body: JSON.stringify({ base: sizes[0], ark: sizes[1] }, null, 2),
    contentType: "application/json",
  })
  expect(sizes[1]).toEqual(sizes[0])
})

test("Ark Switch accepts a touch outside the visual track", async ({
  page,
  hasTouch,
}) => {
  test.skip(!hasTouch, "Requires a coarse pointer")
  await openPreview(page, "ark-ui/switch")

  const preview = page.locator('[aria-label$="live preview"]').first()

  const control = preview.getByRole("switch", {
    name: "Trail condition alerts",
  })

  const track = preview.locator('[data-part="control"]').first()

  await expect(control).not.toBeChecked()
  await track.scrollIntoViewIfNeeded()
  const box = await track.boundingBox()

  if (!box) throw new Error("Switch track is not visible")

  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2 - 20)
  await expect(control).toBeChecked()
})
