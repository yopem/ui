import { expect, test, type Locator } from "@playwright/test"

const fixture = "http://127.0.0.1:4179/?parity=contract-"

async function box(locator: Locator) {
  await expect(locator).toBeVisible()
  const bounds = await locator.boundingBox()

  if (!bounds) throw new Error("Missing bounds")

  return bounds
}

test("native layout axes and placements use logical edges and allow overrides", async ({
  page,
}) => {
  await page.goto(`${fixture}layout`)
  const frame = await box(page.getByTestId("frame"))

  for (const rtl of [false, true]) {
    const start = rtl ? 150 : 0
    const end = rtl ? 0 : 150

    for (const [name, x, y] of [
      ["center-default", 75, 70],
      ["horizontal", 75, 0],
      ["vertical", start, 70],
      ["override", rtl ? 138 : 12, 70],
      ["float-default", end, 0],
      ...["top", "middle", "bottom"].flatMap(
        (side, index) =>
          [
            [`${side}-start`, start, 70 * index],
            [`${side}-center`, 75, 70 * index],
            [`${side}-end`, end, 70 * index],
          ] as const,
      ),
    ] as const) {
      const item = await box(page.getByTestId(name))
      expect([item.x - frame.x, item.y - frame.y], name).toEqual([x, y])
    }

    if (!rtl) {
      await page.getByRole("button", { name: "Change direction" }).click()
      await expect(page.getByTestId("frame")).toHaveAttribute("dir", "rtl")
    }
  }
})

test("native card tables keep table semantics, scroll and draw optional row borders", async ({
  page,
}) => {
  await page.goto(`${fixture}table`)
  const plain = page.getByRole("table", { name: "Default table" })
  const card = page.getByRole("table", { name: "Card table" })
  const borderless = page.getByRole("table", { name: "Borderless card" })
  await expect(
    card.getByRole("columnheader", { name: "Order number" }),
  ).toBeVisible()
  await expect(card).toHaveCSS("border-collapse", "separate")
  await expect(plain).toHaveCSS("border-collapse", "collapse")
  const first = card.getByRole("cell", { name: "First order" })
  const second = card.getByRole("cell", { name: "Second order" })
  await expect(first).toHaveCSS("border-block-end-width", "1px")
  await expect(second).toHaveCSS("border-block-end-width", "0px")
  await expect(borderless.getByRole("cell", { name: "First order" })).toHaveCSS(
    "border-block-end-width",
    "0px",
  )
  expect(
    await first.evaluate((cell) => getComputedStyle(cell).backgroundColor),
  ).not.toBe(
    await second.evaluate((cell) => getComputedStyle(cell).backgroundColor),
  )
  expect(
    await card.evaluate((table) => {
      const parent = table.parentElement

      return (
        parent &&
        parent.scrollWidth > parent.clientWidth &&
        getComputedStyle(parent).overflowX === "auto"
      )
    }),
  ).toBe(true)
})

test("native tabs inherit live sizes and keep vertical RTL indicators on inline start", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(`${fixture}tabs`)
  const overview = page.getByRole("tab", { name: "Overview" })
  const activity = page.getByRole("tab", { name: "Activity" })
  expect((await box(overview)).height).toBeLessThan(
    (await box(activity)).height,
  )
  await page.getByRole("button", { name: "Change tab size" }).click()
  await expect
    .poll(
      async () => (await box(overview)).height - (await box(activity)).height,
    )
    .toBeGreaterThan(0)
  await overview.press("ArrowRight")
  await expect(activity).toBeFocused()
  await expect(page.getByRole("tabpanel", { name: "Activity" })).toBeVisible()
  const vertical = page.getByRole("tablist", { name: "Vertical tabs" })
  const indicator = vertical.locator('[data-slot="tab-indicator"]')
  const one = vertical.getByRole("tab", { name: "One" })
  const two = vertical.getByRole("tab", { name: "Two" })
  await expect(indicator).toHaveCSS(
    "transition-duration",
    /^(?:0|1e-05|0\.00001)s$/,
  )
  const rail = await box(vertical)
  const marker = await box(indicator)
  expect(marker.x + marker.width).toBeCloseTo(rail.x + rail.width)
  await one.press("ArrowDown")
  await expect(two).toBeFocused()
  await expect(two).toHaveAttribute("aria-selected", "true")
  await expect
    .poll(async () => (await box(indicator)).y - (await box(two)).y)
    .toBeCloseTo(0)
  await expect(page.getByRole("tabpanel", { name: "Two" })).toBeVisible()
})

for (const placement of ["default", "start", "center"]) {
  test(`native toast ${placement} placement, RTL and reduced motion`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 880, height: 640 })
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto(`${fixture}toast-${placement}`)
    await page.getByRole("button", { name: "Notify", exact: true }).click()
    const region = page.getByRole("region", { name: /Notifications/ })
    const toast = region.locator('[data-slot="toast"]').first()
    await expect(toast).toHaveCSS("opacity", "1")
    await expect(toast).toHaveCSS(
      "transition-duration",
      /^(?:0|1e-05|0\.00001)s$/,
    )

    for (const rtl of [false, true]) {
      const bounds = await box(toast)
      const { width, height } = page.viewportSize() ?? { width: 0, height: 0 }

      if (placement === "default") {
        expect(height - bounds.y - bounds.height).toBeCloseTo(32)
        expect(rtl ? bounds.x : width - bounds.x - bounds.width).toBeCloseTo(32)
      } else {
        expect(bounds.y).toBeCloseTo(24)

        if (placement === "center")
          expect(bounds.x + bounds.width / 2).toBeCloseTo(width / 2)
        else
          expect(rtl ? width - bounds.x - bounds.width : bounds.x).toBeCloseTo(
            24,
          )
      }

      if (!rtl) {
        await page.getByRole("button", { name: "Change direction" }).click()
        await expect(region).toHaveAttribute("dir", "rtl")
      }
    }

    await page.getByRole("button", { name: "Notify again" }).click()
    await expect(region.getByText("Ready")).toBeVisible()
    await expect(region.getByText("Saved")).toBeVisible()
    const notifications = region.locator('[data-slot="toast"]')
    await expect(notifications).toHaveCount(2)
    expect((await box(notifications.first())).y).not.toEqual(
      (await box(notifications.last())).y,
    )
    await notifications
      .filter({ hasText: "Ready" })
      .getByRole("button", { name: "Dismiss notification" })
      .click()
    await expect(region.getByText("Ready")).toBeHidden()
  })
}

test("native chart legends use named items and keep keys supported", async ({
  page,
}) => {
  await page.goto(`${fixture}legend`)
  const series = page.getByRole("list", { name: "Chart series" })
  const orders = series.getByRole("listitem").filter({ hasText: "Orders" })
  const returns = series.getByRole("listitem").filter({ hasText: "Returns" })
  await expect(orders.locator('[data-slot="chart-indicator"]')).toHaveCSS(
    "background-color",
    "rgb(0, 0, 255)",
  )
  await expect(returns.locator('[data-slot="chart-indicator"]')).toHaveCSS(
    "background-color",
    "rgb(0, 128, 0)",
  )
  await page.getByRole("button", { name: "Toggle legend icons" }).click()
  await expect(orders).toBeVisible()
  await expect(returns).toBeVisible()
  await expect(series.locator('[data-slot="chart-indicator"]')).toHaveCount(0)
  await expect(
    page.getByRole("list", { name: "Chart keys" }).getByRole("listitem"),
  ).toHaveText("Orders")
})
