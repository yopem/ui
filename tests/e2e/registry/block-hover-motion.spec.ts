import type { Locator, Page } from "@playwright/test"

import { expect, test } from "@playwright/test"

function hasHoverTransition(control: Locator, property = "translate") {
  return control.evaluate((node, name) => {
    const style = getComputedStyle(node)

    const durations = style.transitionDuration.split(/,\s*/)

    return style.transitionProperty.split(/,\s*/).some((value, index) => {
      const duration = durations[index % durations.length] ?? "0s"

      return (value === name || value === "all") && parseFloat(duration) > 0
    })
  }, property)
}

async function openPreview(page: Page, name: string, provider: string) {
  const query = provider === "ark-ui" ? "?provider=ark-ui" : ""
  await page.goto(`/blocks/${name}${query}`)

  const preview = page.getByRole("main", { name: `${name} preview` })
  await expect(preview).toHaveAttribute("data-provider", provider, {
    timeout: 20_000,
  })

  return preview
}

for (const provider of ["base-ui", "ark-ui"]) {
  test(`${provider} block actions ease in and return without moving static content`, async ({
    page,
    isMobile,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" })
    const preview = await openPreview(page, "pricing-01", provider)

    const action = preview.getByRole("link", {
      name: "About this Starter example",
    })

    const heading = preview.getByRole("heading", {
      name: "One plan to get started",
    })

    const resting = await action.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    const staticStyle = await heading.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    expect(await hasHoverTransition(action)).toBe(!isMobile)
    expect(await hasHoverTransition(heading)).toBe(false)

    if (isMobile) {
      await action.tap()
      await expect(page).toHaveURL(/#pricing-preview-note$/)
    } else {
      await action.hover()
      await expect(action).not.toHaveCSS("translate", resting)
      await heading.hover()
      await expect(action).toHaveCSS("translate", resting)
      await expect(heading).toHaveCSS("translate", staticStyle)
    }
  })

  test(`${provider} reduced motion leaves block action and keyboard operation intact`, async ({
    page,
    isMobile,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    const preview = await openPreview(page, "pricing-01", provider)

    const action = preview.getByRole("link", {
      name: "About this Starter example",
    })

    const resting = await action.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    expect(await hasHoverTransition(action)).toBe(false)

    if (!isMobile) await action.hover()
    await expect(action).toHaveCSS("translate", resting)

    await action.focus()
    await expect(action).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(page).toHaveURL(/#pricing-preview-note$/)
  })

  test(`${provider} switch hover leaves keyboard operation intact`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "This check uses a hover-capable pointer.")
    await page.emulateMedia({ reducedMotion: "no-preference" })
    const preview = await openPreview(page, "notification-01", provider)

    const toggle = preview.getByRole("switch", { name: "Email notifications" })

    const control = toggle.locator(
      "xpath=ancestor-or-self::*[@data-slot='switch'][1]",
    )

    if (provider === "ark-ui")
      await expect(control).toHaveAttribute("data-scope", "switch")

    const resting = await control.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    await expect(toggle).toBeChecked()
    expect(await hasHoverTransition(control)).toBe(true)
    await control.hover()
    await expect(control).not.toHaveCSS("translate", resting)

    await page.keyboard.press("Tab")
    await expect(toggle).toBeFocused()
    await expect(control).toHaveCSS("translate", resting)
    await page.keyboard.press("Space")
    await expect(toggle).toBeFocused()
    await expect(toggle).not.toBeChecked()
  })

  test(`${provider} select moves the trigger without moving the options`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "This check uses a hover-capable pointer.")
    await page.emulateMedia({ reducedMotion: "no-preference" })
    const preview = await openPreview(page, "integration-01", provider)

    const trigger = preview.getByRole("combobox", {
      name: "Integration category",
    })

    if (provider === "ark-ui")
      await expect(trigger).toHaveAttribute("data-scope", "select")

    const resting = await trigger.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    expect(await hasHoverTransition(trigger)).toBe(true)
    await trigger.hover()
    await expect(trigger).not.toHaveCSS("translate", resting)
    await trigger.click()

    const option = page.getByRole("option", { name: "Planning" })
    await expect(option).toBeVisible()

    const optionResting = await option.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    expect(await hasHoverTransition(option)).toBe(false)
    await option.hover()
    await expect(option).toHaveCSS("translate", optionResting)
  })

  test(`${provider} disabled block actions do not move`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "This check uses a hover-capable pointer.")
    await page.emulateMedia({ reducedMotion: "no-preference" })
    const security = await openPreview(page, "security-01", provider)

    const endSession = security.getByRole("button", {
      name: "End session on Safari on iPhone",
    })

    const resting = await endSession.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    await endSession.hover()
    await expect(endSession).not.toHaveCSS("translate", resting)
    await endSession.click()

    const ended = security.getByRole("button", {
      name: "Ended session on Safari on iPhone",
    })

    await expect(ended).toBeDisabled()
    expect(await hasHoverTransition(ended)).toBe(false)
    await expect(ended).toHaveCSS("translate", resting)

    const file = await openPreview(page, "file-05", provider)
    const copy = file.getByRole("button", { name: "Copy manifest" })
    const browse = file.getByRole("button", { name: "Browse files" })
    await expect(copy).toBeDisabled()
    expect(await hasHoverTransition(copy)).toBe(false)
    expect(await hasHoverTransition(browse)).toBe(true)
  })
}
