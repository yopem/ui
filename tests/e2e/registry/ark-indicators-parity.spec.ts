import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

const livePreview = '[aria-label$="live preview"]'

const portrait = {
  body: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="navy"/></svg>',
  contentType: "image/svg+xml",
}

test("Ark accordion opens and closes with an indicator in both states", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/accordion")

  const preview = page.locator(livePreview).first()

  const initiallyOpen = preview.getByRole("button", {
    name: "Can I extend a loan?",
  })

  const trigger = preview.getByRole("button", { name: "What can I borrow?" })
  const indicator = trigger.locator('[data-slot="accordion-indicator"]')
  const panel = preview.getByRole("region", { name: "What can I borrow?" })

  await expect(initiallyOpen).toHaveAttribute("aria-expanded", "true")
  await initiallyOpen.click()
  await expect(initiallyOpen).toHaveAttribute("aria-expanded", "false")
  await expect(indicator).toBeVisible()

  const closed = await indicator.evaluate(
    (element) => getComputedStyle(element).transform,
  )

  await trigger.press("Enter")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await expect(panel).toBeVisible()
  await expect(indicator).toBeVisible()
  await expect(indicator).not.toHaveCSS("transform", closed)

  await trigger.press("Space")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(panel).toBeHidden()
  await expect(indicator).toHaveCSS("transform", closed)
})

test("Ark avatar shows the loaded image instead of its fallback", async ({
  page,
}) => {
  await page.route("https://images.unsplash.com/**", (route) =>
    route.fulfill(portrait),
  )
  await openPreview(page, "ark-ui/avatar")
  const preview = page.locator(livePreview).first()
  const image = preview.getByRole("img", { name: "Casey Blake" })

  await expect(image).toBeVisible()
  await expect(image).toHaveJSProperty("naturalWidth", 16)
  await expect(preview.locator('[data-slot="avatar-fallback"]')).toBeHidden()
})

test("Ark Message shows loaded portraits and falls back when a portrait fails", async ({
  page,
}) => {
  await page.route("https://images.pexels.com/**", (route) =>
    route.request().url().includes("/774909/")
      ? route.fulfill(portrait)
      : route.abort(),
  )
  await openPreview(page, "ark-ui/message")

  const avatars = page
    .locator(livePreview)
    .first()
    .locator('[data-slot="message-avatar"]')

  const loaded = avatars.nth(0)
  const failed = avatars.nth(1)

  await expect(loaded.locator("img")).toBeVisible()
  await expect(loaded.locator("img")).toHaveJSProperty("naturalWidth", 16)
  await expect(loaded.locator('[data-slot="avatar-fallback"]')).toBeHidden()
  await expect(failed.locator("img")).toBeHidden()
  await expect(failed.getByText("YO", { exact: true })).toBeVisible()
})

for (const component of ["meter", "progress"] as const) {
  test(`Ark ${component} paints its value inside the track`, async ({
    page,
  }) => {
    await openPreview(page, `ark-ui/${component}`)
    const preview = page.locator(livePreview).first()
    const track = preview.locator(`[data-slot="${component}-track"]`)
    const fill = track.locator(`[data-slot="${component}-indicator"]`)

    await expect(
      preview.getByRole(component === "meter" ? "meter" : "progressbar"),
    ).toHaveCount(1)
    await expect(fill).toBeVisible()

    const sizes = await track.evaluate((element) => {
      const trackBox = element.getBoundingClientRect()
      const fillBox = element.firstElementChild?.getBoundingClientRect()

      return {
        track: trackBox.height,
        fill: fillBox?.height,
        ratio: (fillBox?.width ?? 0) / trackBox.width,
      }
    })

    expect(sizes.fill).toBe(sizes.track)
    expect(sizes.ratio).toBeGreaterThan(0)
    expect(sizes.ratio).toBeLessThanOrEqual(1)

    if (component === "meter") expect(sizes.ratio).toBeCloseTo(0.75, 2)
  })
}

test("Ark Scroll Area paints and moves its thumb on hover or touch scroll", async ({
  page,
  isMobile,
}) => {
  await openPreview(page, "ark-ui/scroll-area")
  const preview = page.locator(livePreview).first()

  const viewport = preview.getByRole("group", {
    name: "Scrollable content",
    exact: true,
  })

  const vertical = preview.locator(
    '[data-slot="scroll-area-scrollbar"][data-orientation="vertical"]',
  )

  const horizontal = preview.locator(
    '[data-slot="scroll-area-scrollbar"][data-orientation="horizontal"]',
  )

  const thumb = vertical.locator('[data-slot="scroll-area-thumb"]')

  await expect(horizontal).toBeHidden()
  await expect(viewport).toHaveCSS("scrollbar-width", "none")
  await viewport.evaluate((element) =>
    element.scrollIntoView({ block: "center" }),
  )
  await expect(vertical).toHaveCSS("opacity", "0")

  const viewportBox = await viewport.boundingBox()

  const initial = await thumb.evaluate((element) => {
    const { height, y } = element.getBoundingClientRect()

    return { height, y }
  })

  if (!viewportBox) throw new Error("Scroll Area viewport is not visible")

  expect(initial.height).toBeGreaterThan(0)
  expect(initial.height).toBeLessThan(viewportBox.height)

  if (isMobile) {
    const x = Math.floor(viewportBox.x + viewportBox.width / 2)
    const y = Math.floor(viewportBox.y + viewportBox.height * 0.75)
    const session = await page.context().newCDPSession(page)

    try {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      })

      for (const offset of [25, 50, 75, 100, 125]) {
        await session.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x, y: y - offset }],
        })
      }

      await session.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      })
    } finally {
      await session.detach()
    }
  } else {
    await viewport.hover()
  }

  await expect(vertical).toHaveCSS("opacity", "1")
  await expect(thumb).toBeVisible()
  expect((await thumb.boundingBox())?.width ?? 0).toBeGreaterThan(0)

  if (!isMobile) await viewport.press("End")
  await expect
    .poll(() => viewport.evaluate((element) => element.scrollTop))
    .toBeGreaterThan(0)
  await expect
    .poll(async () => (await thumb.boundingBox())?.y ?? 0)
    .toBeGreaterThan(initial.y)

  if (!isMobile) await page.mouse.move(0, 0)
  await expect(vertical).toHaveCSS("opacity", "0")
})

test("Ark slider paints its range as the keyboard changes its value", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/slider")
  const preview = page.locator(livePreview).first()
  const slider = preview.getByRole("slider", { name: "Volume" })
  const indicator = preview.locator('[data-slot="slider-indicator"]')

  await expect(indicator).toBeVisible()
  const initial = await indicator.boundingBox()
  await slider.press("End")
  await expect(slider).toHaveAttribute("aria-valuenow", "100")
  await expect
    .poll(async () => (await indicator.boundingBox())?.width ?? 0)
    .toBeGreaterThan(initial?.width ?? 0)
})

test("Ark switch separates its label from its control and keeps native input behavior", async ({
  page,
}) => {
  await openPreview(page, "ark-ui/switch")
  const preview = page.locator(livePreview).first()
  const label = preview.getByText("Trail condition alerts", { exact: true })
  const input = preview.getByRole("switch", { name: "Trail condition alerts" })
  const control = label.locator("..").locator('[data-part="control"]')
  const labelBox = await label.boundingBox()
  const controlBox = await control.boundingBox()

  expect(labelBox?.x ?? 0).toBeGreaterThan(
    (controlBox?.x ?? 0) + (controlBox?.width ?? 0),
  )
  expect(
    Math.abs(
      (labelBox?.y ?? 0) +
        (labelBox?.height ?? 0) / 2 -
        (controlBox?.y ?? 0) -
        (controlBox?.height ?? 0) / 2,
    ),
  ).toBeLessThan(1)
  await label.click()
  await expect(input).toBeChecked()
  await input.press("Space")
  await expect(input).not.toBeChecked()
  await expect(
    preview.getByRole("switch", { name: "Disabled alerts" }),
  ).toBeDisabled()
})
