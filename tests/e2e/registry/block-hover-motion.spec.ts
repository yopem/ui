import type { Locator } from "@playwright/test"

import { expect, test } from "@playwright/test"

function hasHoverTransition(control: Locator, property = "translate") {
  return control.evaluate((node, name) => {
    const style = getComputedStyle(node)

    return (
      style.transitionProperty.split(/,\s*/).includes(name) &&
      style.transitionDuration
        .split(/,\s*/)
        .some((value) => parseFloat(value) > 0)
    )
  }, property)
}

for (const provider of ["base-ui", "ark-ui"]) {
  const query = provider === "ark-ui" ? "?provider=ark-ui" : ""

  test(`${provider} block actions ease in and return without moving static content`, async ({
    page,
    isMobile,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" })
    await page.goto(`/blocks/pricing-01${query}`)

    const action = page.getByRole("link", {
      name: "About this Starter example",
    })

    const heading = page
      .getByRole("main", { name: "pricing-01 preview" })
      .getByRole("heading", { name: "One plan to get started" })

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
    await page.goto(`/blocks/pricing-01${query}`)

    const action = page.getByRole("link", {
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
    await page.goto(`/blocks/notification-01${query}`)

    const toggle = page.getByRole("switch", { name: "Email notifications" })

    const control = toggle.locator(
      "xpath=ancestor-or-self::*[@data-slot='switch'][1]",
    )

    const resting = await control.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    await expect(toggle).toBeChecked()
    expect(await hasHoverTransition(control)).toBe(true)
    await control.hover()
    await expect(control).not.toHaveCSS("translate", resting)

    await toggle.focus()
    await page.keyboard.press("Space")
    await expect(toggle).toBeFocused()
    await expect(toggle).not.toBeChecked()
    await expect(control).toHaveCSS("translate", resting)
  })

  test(`${provider} select moves the trigger without moving the options`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "This check uses a hover-capable pointer.")
    await page.emulateMedia({ reducedMotion: "no-preference" })
    await page.goto(`/blocks/integration-01${query}`)

    const trigger = page.getByRole("combobox", { name: "Integration category" })

    const resting = await trigger.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    expect(await hasHoverTransition(trigger)).toBe(true)
    await trigger.hover()
    await expect(trigger).not.toHaveCSS("translate", resting)
    await trigger.click()

    const option = page.getByRole("option", { name: "Planning" })
    await expect(option).toBeVisible()
    expect(await hasHoverTransition(option)).toBe(false)
  })

  test(`${provider} disabled block actions do not move`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "This check uses a hover-capable pointer.")
    await page.emulateMedia({ reducedMotion: "no-preference" })
    await page.goto(`/blocks/security-01${query}`)

    const endSession = page.getByRole("button", {
      name: "End session on Safari on iPhone",
    })

    const resting = await endSession.evaluate(
      (node) => getComputedStyle(node).translate,
    )

    await endSession.hover()
    await expect(endSession).not.toHaveCSS("translate", resting)
    await endSession.click()

    const ended = page.getByRole("button", {
      name: "Ended session on Safari on iPhone",
    })

    await expect(ended).toBeDisabled()
    expect(await hasHoverTransition(ended)).toBe(false)
    await expect(ended).toHaveCSS("translate", resting)

    await page.goto(`/blocks/file-05${query}`)
    const copy = page.getByRole("button", { name: "Copy manifest" })
    const browse = page.getByRole("button", { name: "Browse files" })
    await expect(copy).toBeDisabled()
    expect(await hasHoverTransition(copy)).toBe(false)
    expect(await hasHoverTransition(browse)).toBe(true)
  })
}
