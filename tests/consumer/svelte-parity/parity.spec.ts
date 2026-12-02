import { expect, test } from "@playwright/test"

const fixture = "http://127.0.0.1:4179/?parity="

test("Chart formats tooltip parts and uses defaultIndex only for initial focus", async ({
  page,
}) => {
  await page.goto(`${fixture}chart`)
  const trigger = page.getByRole("button", { name: "Mount chart" })
  await trigger.click()
  const events = page.getByLabel("Chart events")
  const tooltip = page.locator('[data-slot="chart-tooltip-content"]')
  const label = tooltip.getByText("Month: February")
  const indicator = tooltip.locator('[data-indicator="dashed"]')
  await expect(events).toHaveText("Feb")
  await expect(label).toBeVisible()
  await expect(tooltip.getByText("units 1: 31 (Feb)")).toBeVisible()
  await expect(indicator).toBeVisible()
  await expect(indicator).toHaveCSS(
    "border-inline-start-color",
    "rgb(37, 99, 235)",
  )
  await expect(trigger).toBeFocused()
  await trigger.press("Escape")
  await expect(tooltip).toBeHidden()
  await expect(events).toHaveText("none")
  await page.getByRole("button", { name: "Toggle tooltip details" }).click()
  await page.getByRole("button", { name: "Update chart" }).click()
  await expect(events).toHaveText("none")
  await expect(tooltip).toBeHidden()

  const chart = page.getByRole("img", { name: "Orders by month" })
  await chart.focus()
  await chart.press("ArrowRight")
  await expect(tooltip).toBeVisible()
  await expect(indicator).toBeHidden()
  await expect(
    tooltip.locator('[data-slot="chart-tooltip-label"]'),
  ).toBeHidden()
  await chart.press("Escape")
  await expect(tooltip).toBeHidden()
})

test("Chart ignores an invalid initial index", async ({ page }) => {
  await page.goto(`${fixture}invalid-chart`)
  await page.getByRole("button", { name: "Mount chart" }).click()
  await expect(page.getByLabel("Chart events")).toHaveText("none")
  await expect(page.locator('[data-slot="chart-tooltip-content"]')).toBeHidden()
})

test("Sidebar saves desktop choices and does not save mobile choices", async ({
  page,
  context,
}) => {
  await page.goto(`${fixture}sidebar`)
  const trigger = page.getByRole("button", { name: "Toggle sidebar" })
  const changes = page.getByLabel("Sidebar changes")
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await trigger.press("Control+b")
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(changes).toHaveText("1")

  const cookie = (await context.cookies()).find(
    ({ name }) => name === "sidebar_state",
  )

  expect(cookie).toMatchObject({ value: "false", path: "/" })
  expect(cookie?.expires).toBeGreaterThan(Date.now() / 1000 + 6 * 86400)
  await page.reload()
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(changes).toHaveText("0")

  await page.setViewportSize({ width: 390, height: 800 })
  await trigger.click()
  const mobile = page.getByRole("dialog", { name: "Workspace" })
  await expect(mobile).toBeVisible()
  await mobile.getByRole("button", { name: "Close sidebar" }).click()
  await expect(mobile).toBeHidden()
  expect(
    (await context.cookies()).find(({ name }) => name === "sidebar_state"),
  ).toEqual(cookie)
  await expect(changes).toHaveText("0")
  await page.setViewportSize({ width: 1000, height: 800 })
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
})

test("Sidebar honors a bound value and ignores an invalid cookie", async ({
  page,
  context,
}) => {
  await context.addCookies([
    { url: fixture, name: "sidebar_state", value: "false" },
  ])
  await page.goto(`${fixture}controlled-sidebar`)
  const trigger = page.getByRole("button", { name: "Toggle sidebar" })
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
  await trigger.click()
  await expect(trigger).toHaveAttribute("aria-expanded", "false")
  await expect(page.getByLabel("Sidebar changes")).toHaveText("1")
  await trigger.click()
  expect(
    (await context.cookies()).find(({ name }) => name === "sidebar_state")
      ?.value,
  ).toBe("true")

  await context.addCookies([
    { url: fixture, name: "sidebar_state", value: "invalid" },
  ])
  await page.goto(`${fixture}sidebar`)
  await expect(trigger).toHaveAttribute("aria-expanded", "true")
})

const overlays = [
  {
    trigger: "Open dialog",
    name: "Demo dialog",
    slot: "dialog-popup",
    motion: "scale",
  },
  {
    trigger: "Open alert",
    name: "Demo alert",
    slot: "alert-dialog-popup",
    motion: "scale",
    role: "alertdialog",
  },
  {
    trigger: "Open mobile dialog",
    name: "Mobile dialog",
    slot: "dialog-popup",
    motion: "translate",
  },
  ...["left", "right", "top", "bottom"].map((side) => ({
    trigger: `Open ${side} sheet`,
    name: "Demo sheet",
    slot: "sheet-popup",
    motion: "translate",
  })),
  {
    trigger: "Open drawer",
    name: "Demo drawer",
    slot: "drawer-popup",
    motion: "translate",
  },
  {
    trigger: "Open popover",
    name: "Demo popover",
    slot: "popover-popup",
    motion: "scale",
  },
] as const

for (const preference of ["no-preference", "reduce"] as const) {
  test(`Overlay open and close with motion preference: ${preference}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: preference })
    await page.setViewportSize({ width: 390, height: 800 })
    await page.goto(`${fixture}overlay`)

    for (const overlay of overlays) {
      const trigger = page.getByRole("button", {
        name: overlay.trigger,
        exact: true,
      })

      const role = "role" in overlay ? overlay.role : "dialog"

      const popup = page
        .getByRole(role, { name: overlay.name })
        .and(page.locator(`[data-slot="${overlay.slot}"]`))

      await trigger.click()
      await expect(popup).toBeVisible()

      const animations = await popup.evaluate((element) =>
        element
          .getAnimations()
          .flatMap((animation) =>
            animation.effect instanceof KeyframeEffect
              ? animation.effect.getKeyframes()
              : [],
          ),
      )

      if (preference === "reduce") expect(animations).toEqual([])
      else {
        const motion = animations.map((frame) => frame[overlay.motion])
        expect(
          new Set(motion.filter((value) => value !== undefined)).size,
        ).toBeGreaterThan(1)
      }

      await popup.evaluate((element) =>
        Promise.all(
          element.getAnimations().map((animation) => animation.finished),
        ),
      )
      const id = await popup.getAttribute("id")
      const closed = page.locator(`[id="${id}"][data-state="closed"]`)
      await page.keyboard.press("Escape")

      if (preference === "no-preference") {
        await expect(closed).toBeVisible()
      }

      await expect(closed).toBeHidden()
      await expect(trigger).toBeFocused()
    }
  })
}
