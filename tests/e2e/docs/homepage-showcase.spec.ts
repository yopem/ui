import type { Page } from "@playwright/test"

import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { registryItemSchema } from "@registry/schema"

import { openDocsPage } from "./helpers"

function showcase(page: Page, slug: string) {
  return page.locator(`section[aria-labelledby="showcase-${slug}"]`)
}

test("distant previews load on approach and retain edited state", async ({
  page,
}) => {
  await openDocsPage(page, "/")
  const label = showcase(page, "label")
  await expect(label.getByRole("textbox")).toHaveCount(0)
  await label.scrollIntoViewIfNeeded()
  const email = label.getByRole("textbox")
  await email.fill("preview@example.com")
  await page.getByRole("heading", { level: 1 }).scrollIntoViewIfNeeded()
  await label.scrollIntoViewIfNeeded()
  await expect(email).toHaveValue("preview@example.com")
})

test("previews load when IntersectionObserver is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Reflect.deleteProperty(window, "IntersectionObserver")
  })
  await openDocsPage(page, "/")
  await expect(showcase(page, "label").getByRole("textbox")).toHaveCount(1)
})

for (const theme of ["light", "dark"] as const) {
  test.describe(`${theme} homepage`, () => {
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" })
      await page.addInitScript(
        (value) => localStorage.setItem("yopem-ui-theme", value),
        theme,
      )
    })

    test("@a11y gallery exposes live examples and component links without overflow", async ({
      page,
      request,
    }, testInfo) => {
      test.setTimeout(90_000)
      const errors: string[] = []
      page.on("pageerror", (error) => errors.push(error.message))
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text())
      })
      await openDocsPage(page, "/")
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme)

      const response = await request.get("/components.md")
      expect(response.status()).toBe(200)

      const showcaseSlugs = Array.from(
        (await response.text()).matchAll(/\]\(\/components\/([\w-]+)\.md\)/g),
        (match) => match[1],
      ).filter((slug) => !slug.startsWith("use-"))

      expect(showcaseSlugs.length).toBeGreaterThan(0)
      await expect(page.getByTestId("homepage-preview")).toHaveCount(
        showcaseSlugs.length,
      )

      for (const group of ["Components", "Layout", "Typography"]) {
        await expect(
          page.getByRole("heading", { name: group, level: 2, exact: true }),
        ).toBeVisible()
      }

      for (const slug of showcaseSlugs) {
        const card = showcase(page, slug)
        await card.scrollIntoViewIfNeeded()
        await expect(
          card.getByRole("status", { name: /^Loading .* preview$/ }),
        ).toHaveCount(0)
        await expect(card.locator("h1, h2")).toHaveCount(0)
        await expect(
          card.getByRole("heading", { level: 3 }).first(),
        ).toBeVisible()
        await expect(
          card.getByTestId("homepage-preview").locator(":scope > *").first(),
        ).toBeVisible()
        await expect(
          card.getByRole("link", { name: /source and API$/ }),
        ).toHaveAttribute("href", `/components/${slug}`)
      }

      for (const slug of ["button", "badge", "avatar"]) {
        const preview = showcase(page, slug).getByLabel(/live preview$/)
        const component = preview.locator(`[data-slot="${slug}"]`).first()
        const canvasBox = await preview.boundingBox()
        const componentBox = await component.boundingBox()

        expect(canvasBox).not.toBeNull()
        expect(componentBox).not.toBeNull()
        expect(componentBox!.width).toBeLessThan(canvasBox!.width * 0.75)
      }

      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
        )
        .toBeLessThanOrEqual(1)
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      expect(errors).toEqual([])
      await testInfo.attach(`homepage-gallery-${theme}`, {
        body: await page.screenshot({
          fullPage: true,
          animations: "disabled",
          scale: "css",
        }),
        contentType: "image/png",
      })

      await showcase(page, "tabs")
        .getByRole("link", { name: /source and API$/ })
        .click()
      await expect(page).toHaveURL(/\/components\/tabs$/)
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    })

    test("selection examples keep independent state and support keyboard input", async ({
      page,
    }) => {
      await openDocsPage(page, "/")
      const reservation = showcase(page, "card")
      await reservation
        .getByRole("textbox", { name: "Name", exact: true })
        .fill("Wetland survey")
      await expect(
        reservation.getByRole("textbox", { name: "Name", exact: true }),
      ).toHaveValue("Wetland survey")
      await reservation.getByRole("combobox").click()
      await page
        .getByRole("option", { name: "Audio recording", exact: true })
        .click()
      await expect(reservation.getByRole("combobox")).toContainText(
        "Audio recording",
      )

      const tabs = showcase(page, "tabs")
      await tabs.scrollIntoViewIfNeeded()
      await tabs
        .getByRole("tab", { name: "Meeting point", exact: true })
        .focus()
      await page.keyboard.press("ArrowRight")
      await expect(
        tabs.getByRole("tab", { name: "Equipment", exact: true }),
      ).toBeFocused()
      await page.keyboard.press("Enter")
      await expect(
        tabs.getByRole("tab", { name: "Equipment", exact: true }),
      ).toHaveAttribute("aria-selected", "true")
      await expect(
        tabs.getByRole("tabpanel", { name: "Equipment", exact: true }),
      ).toBeVisible()

      await reservation
        .getByRole("button", { name: "Reserve kit", exact: true })
        .click()
      await expect(reservation.getByRole("status")).toBeVisible()
      await expect(
        tabs.getByRole("tab", { name: "Equipment", exact: true }),
      ).toHaveAttribute("aria-selected", "true")

      const radios = showcase(page, "radio-group")
      await radios.scrollIntoViewIfNeeded()
      await radios.getByRole("radio", { name: /Birdwatching/ }).focus()
      await page.keyboard.press("ArrowDown")
      await expect(
        radios.getByRole("radio", { name: /Audio recording/ }),
      ).toBeChecked()
      const checkboxes = showcase(page, "checkbox-group")
      await checkboxes.scrollIntoViewIfNeeded()

      const audio = checkboxes.getByRole("checkbox", {
        name: "Audio recording",
        exact: true,
      })

      await audio.focus()
      await page.keyboard.press("Space")
      await expect(audio).toBeChecked()
      await expect(
        checkboxes.getByRole("checkbox", { name: "Birdwatching", exact: true }),
      ).toBeChecked()
      await expect(reservation.getByRole("combobox")).toContainText(
        "Audio recording",
      )

      await showcase(page, "combobox").scrollIntoViewIfNeeded()
      const equipment = showcase(page, "combobox").getByRole("combobox")
      await equipment.fill("no-such-equipment")
      await expect(page.getByRole("option")).toHaveCount(0)
      await equipment.fill("Audio")
      await page
        .getByRole("option", { name: "Audio recorder", exact: true })
        .click()
      await expect(equipment).toHaveValue("Audio recorder")

      const marquee = showcase(page, "marquee")
      await marquee.scrollIntoViewIfNeeded()
      await marquee.getByRole("link", { name: "Layout guide" }).focus()
      await page.keyboard.press("Tab")
      await expect(
        marquee.getByRole("link", { name: "Component catalog" }),
      ).toBeFocused()
    })

    test("input examples accept values and preserve disabled controls", async ({
      page,
    }) => {
      await openDocsPage(page, "/")

      await showcase(page, "number-field").scrollIntoViewIfNeeded()

      const quantity = showcase(page, "number-field").getByRole("textbox", {
        name: "Quantity",
        exact: true,
      })

      await quantity.focus()
      await quantity.press("ArrowUp")
      await expect(quantity).toHaveValue("1")

      const code = showcase(page, "otp-field")
      await code.scrollIntoViewIfNeeded()

      const first = code.getByRole("textbox", {
        name: "One-time password",
        exact: true,
      })

      await first.fill("4")
      await expect(
        code.getByRole("textbox", { name: "Character 2 of 6" }),
      ).toBeFocused()
      await page.keyboard.type("82716")
      await expect(first).toHaveValue("4")

      for (const [index, value] of ["8", "2", "7", "1", "6"].entries()) {
        await expect(
          code.getByRole("textbox", { name: `Character ${index + 2} of 6` }),
        ).toHaveValue(value)
      }

      await showcase(page, "slider").scrollIntoViewIfNeeded()

      const volume = showcase(page, "slider").getByRole("slider", {
        name: "Volume",
      })

      await volume.focus()
      await volume.press("ArrowRight")
      await expect(volume).toHaveAttribute("aria-valuenow", "51")
      const ratings = showcase(page, "rating")
      await ratings.scrollIntoViewIfNeeded()
      await ratings
        .getByRole("radiogroup", { name: "Rate this component" })
        .getByRole("radio", { name: "4 stars" })
        .click()
      await expect(
        ratings
          .getByRole("radiogroup", { name: "Rate this component" })
          .getByRole("radio", { name: "4 stars" }),
      ).toBeChecked()

      for (const radio of await ratings
        .getByRole("radiogroup", { name: "Disabled rating" })
        .getByRole("radio")
        .all()) {
        await expect(radio).toBeDisabled()
      }

      await showcase(page, "input-group").scrollIntoViewIfNeeded()

      const search = showcase(page, "input-group").getByRole("searchbox", {
        name: "Search",
        exact: true,
      })

      await search.fill("Button")
      await expect(search).toHaveValue("Button")
    })

    test("@a11y overlays open from keyboard and restore trigger focus", async ({
      page,
    }, testInfo) => {
      await openDocsPage(page, "/")

      await showcase(page, "dialog").scrollIntoViewIfNeeded()

      const dialogTrigger = showcase(page, "dialog").getByRole("button", {
        name: "Open Dialog",
        exact: true,
      })

      await dialogTrigger.focus()
      await dialogTrigger.press("Enter")

      const dialog = page.getByRole("dialog", {
        name: "Edit reservation",
        exact: true,
      })

      await expect(dialog).toBeVisible()
      await expect(dialog.locator(":focus")).toBeVisible()
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      await page.keyboard.press("Escape")
      await expect(dialog).toBeHidden()
      await expect(dialogTrigger).toBeFocused()

      await showcase(page, "popover").scrollIntoViewIfNeeded()

      const popoverTrigger = showcase(page, "popover").getByRole("button", {
        name: "Open Popover",
        exact: true,
      })

      await popoverTrigger.focus()
      await popoverTrigger.press("Enter")

      const feedback = page.getByRole("textbox", {
        name: "Send feedback",
        exact: true,
      })

      await expect(feedback).toBeVisible()
      await feedback.fill("Example feedback")
      await expect(feedback).toHaveValue("Example feedback")
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      await testInfo.attach(`homepage-popover-${theme}`, {
        body: await page.screenshot({ animations: "disabled" }),
        contentType: "image/png",
      })
      await page.keyboard.press("Escape")
      await expect(feedback).toBeHidden()
      await expect(popoverTrigger).toBeFocused()
    })
  })
}

test("message homepage uses a compact conversation", async ({
  page,
}, testInfo) => {
  await page.goto("/")
  await expect(
    page.getByRole("button", { name: "Search documentation", exact: true }),
  ).toBeEnabled({ timeout: 30_000 })

  const card = showcase(page, "message")

  await card.scrollIntoViewIfNeeded()

  const preview = card.getByTestId("homepage-preview")

  await expect(preview.locator('[data-slot="message"]')).toHaveCount(2)
  await expect(preview.getByRole("button")).toHaveCount(0)
  await expect(preview.getByRole("link")).toHaveCount(0)
  await expect(
    card.getByRole("link", { name: "Message source and API" }),
  ).toHaveAttribute("href", "/components/message")
  await card.screenshot({
    path: testInfo.outputPath("message-homepage.png"),
    scale: "css",
  })
})

test("chart homepage uses one compact preview", async ({ page }, testInfo) => {
  await openDocsPage(page, "/")
  const card = showcase(page, "chart")
  await card.scrollIntoViewIfNeeded()
  await expect(card.locator("svg[role=img]")).toHaveCount(1)
  await expect(card.getByRole("region", { name: /examples$/ })).toHaveCount(0)
  await card.screenshot({
    path: testInfo.outputPath("chart-homepage.png"),
    scale: "css",
  })
})

test("browse and filter live blocks without opening a dialog", async ({
  page,
}) => {
  test.setTimeout(60_000)

  await openDocsPage(page, "/")
  const sections = page.getByRole("navigation", { name: "Homepage sections" })
  await expect(sections.locator('a[href="#headers"]')).toHaveCount(0)
  await expect(
    page.getByRole("heading", { name: "Headers", level: 2, exact: true }),
  ).toHaveCount(0)
  await expect(page.locator('a[href^="/blocks/"]')).toHaveCount(0)

  await sections.getByRole("link", { name: "Blocks", exact: true }).click()
  await expect(page).toHaveURL(/\/blocks\/?$/)
  const allBlocks = page.getByRole("tabpanel", { name: "All", exact: true })
  await expect(
    allBlocks.getByRole("link", { name: "Documentation" }),
  ).toHaveCount(0)
  await expect(
    allBlocks.getByRole("link", { name: "Open footer-01 preview" }),
  ).toHaveAttribute("href", "/blocks/footer-01")
  await allBlocks
    .frameLocator('iframe[title="login-01 preview"]')
    .getByLabel("Email", { exact: true })
    .fill("reader@example.com")
  await page.getByRole("tab", { name: "Sidebar", exact: true }).click()
  await expect(page.locator("iframe")).toHaveCount(16)
  await page.reload()
  await expect(page.getByRole("tab", { name: "Sidebar" })).toHaveAttribute(
    "aria-selected",
    "true",
  )
  await page.getByRole("tab", { name: "Signup" }).click()
  await expect(page.locator("iframe")).toHaveCount(5)
  await page
    .getByRole("link", { name: "Open signup-01 preview", exact: true })
    .click()
  await expect(page).toHaveURL(/\/blocks\/signup-01$/)
  await expect(page.getByLabel("Email", { exact: true })).toBeVisible()
})

test("blocks gallery filters page layouts and preserves the selected provider", async ({
  page,
}) => {
  test.setTimeout(60_000)
  await openDocsPage(page, "/blocks?type=login")
  const filters = page.getByRole("tablist", { name: "Block type" })

  for (const [label, family] of [
    ["Pricing", "pricing"],
    ["Profile", "profile"],
    ["Onboarding", "onboarding"],
    ["Feed", "feed"],
    ["Blog Post", "blog-post"],
    ["Account", "account"],
    ["Notification", "notification"],
    ["Security", "security"],
    ["Billing", "billing"],
    ["Team", "team"],
    ["Member", "member"],
    ["Customer", "customer"],
    ["Project", "project"],
    ["File", "file"],
    ["Integration", "integration"],
  ]) {
    await filters.getByRole("tab", { name: label, exact: true }).click()
    await expect(page).toHaveURL(
      (url) => url.searchParams.get("type") === family,
    )
    const panel = page.getByRole("tabpanel", { name: label, exact: true })
    await expect(panel.getByRole("region")).toHaveCount(5)
    await expect(
      panel.getByRole("region", { name: new RegExp(`^${family}-0[1-5]$`) }),
    ).toHaveCount(5)
  }

  await page
    .getByRole("navigation", { name: "Block provider" })
    .getByRole("link", { name: "Ark UI", exact: true })
    .click()
  await expect(page).toHaveURL(
    (url) =>
      url.searchParams.get("type") === "integration" &&
      url.searchParams.get("provider") === "ark-ui",
  )
  await page.getByRole("link", { name: "Open integration-01 preview" }).click()
  await expect(page).toHaveURL("/blocks/integration-01?provider=ark-ui")
  await expect(
    page.getByRole("main", { name: "integration-01 preview" }),
  ).toBeVisible()
})

test("blocks gallery ignores the retired dashboard filter for both providers", async ({
  page,
}) => {
  for (const [provider, query] of [
    ["Base UI", ""],
    ["Ark UI", "&provider=ark-ui"],
  ]) {
    await openDocsPage(page, `/blocks?type=dashboard${query}`)
    await expect(
      page
        .getByRole("navigation", { name: "Block provider" })
        .getByRole("link", { name: provider, exact: true }),
    ).toHaveAttribute("aria-current", "page")
    const filters = page.getByRole("tablist", { name: "Block type" })
    await expect(
      filters.getByRole("tab", { name: "All", exact: true }),
    ).toHaveAttribute("aria-selected", "true")
    await expect(
      filters.getByRole("tab", { name: "Dashboard", exact: true }),
    ).toHaveCount(0)
    const panel = page.getByRole("tabpanel", { name: "All", exact: true })
    await expect(
      panel.getByRole("region", { name: "account-01", exact: true }),
    ).toBeVisible()
    await expect(
      panel.getByRole("region", { name: /^dashboard-0[1-5]$/ }),
    ).toHaveCount(0)
  }
})

test("gallery keeps desktop sidebar compositions visible and offers a mobile preview", async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000)
  await openDocsPage(page, "/blocks?type=sidebar")
  await expect(
    page.getByRole("tab", { name: "Sidebar", exact: true }),
  ).toHaveAttribute("aria-selected", "true")
  const cards = page.locator('section[aria-labelledby^="block-sidebar-"]')
  await expect(cards).toHaveCount(16)

  for (const card of await cards.all()) {
    const frame = card.locator("iframe")
    await frame.scrollIntoViewIfNeeded()
    const embedded = frame.contentFrame()
    const workspace = embedded.getByRole("region", { name: "Workspace" })
    await expect(workspace).toBeVisible()

    if ((await frame.getAttribute("title")) !== "sidebar-13 preview")
      await expect(
        embedded.locator('[data-slot="sidebar-container"]').first(),
      ).toBeVisible()
    const frameBounds = await frame.boundingBox()
    expect(frameBounds?.width).toBeLessThanOrEqual(
      page.viewportSize()?.width ?? 0,
    )
    await frame.screenshot({
      path: testInfo.outputPath(`${await frame.getAttribute("title")}.png`),
      animations: "disabled",
    })
  }

  const first = cards.first()
  await first.getByRole("button", { name: "Mobile", exact: true }).click()
  const embedded = first.locator("iframe").contentFrame()
  await embedded.getByRole("button", { name: /toggle sidebar/i }).click()
  await expect(embedded.getByRole("dialog")).toBeVisible()
})

test("block category filters stay on one keyboard-accessible row", async ({
  page,
}) => {
  test.setTimeout(120_000)
  await page.goto("/blocks?type=file")
  const list = page.getByRole("tablist", { name: "Block type" })
  await expect(
    list.getByRole("tab", { name: "File", exact: true }),
  ).toHaveAttribute("aria-selected", "true", { timeout: 90_000 })

  const scrollbar = page.locator(
    '[data-block-category-scroll] [data-orientation="horizontal"][data-slot="scroll-area-scrollbar"]',
  )

  await expect(scrollbar).toHaveCSS("opacity", "1")
  await expect(
    scrollbar.locator('[data-slot="scroll-area-thumb"]'),
  ).toBeVisible()
  const first = list.getByRole("tab", { name: "All", exact: true })
  const last = list.getByRole("tab", { name: "Integration", exact: true })
  const firstBox = await first.boundingBox()
  const lastBox = await last.boundingBox()
  expect(lastBox?.y).toBe(firstBox?.y)
  await list.getByRole("tab", { name: "File", exact: true }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(last).toBeFocused()
  await expect(last).toBeInViewport({ ratio: 1 })
  const viewport = page.getByRole("group", { name: "Block categories" })
  await expect(viewport.getByRole("tab", { name: "Integration" })).toBeFocused()
  await expect
    .poll(() => viewport.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0)
})

test("block category mouse drag scrolls without activating tabs", async ({
  page,
}) => {
  test.setTimeout(120_000)
  await page.setViewportSize({ width: 480, height: 800 })
  await page.goto("/blocks?type=header")

  const viewport = page.getByRole("group", { name: "Block categories" })
  const tab = (name: string) => viewport.getByRole("tab", { name, exact: true })
  const header = tab("Header")
  const login = tab("Login")
  await expect(header).toHaveAttribute("aria-selected", "true", {
    timeout: 90_000,
  })
  await header.focus()

  const start = await login.boundingBox()

  if (!start) throw new Error("Expected a visible Login tab")

  const x = start.x + start.width / 2
  const y = start.y + start.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await expect(header).toHaveAttribute("aria-selected", "true")
  await page.mouse.move(x - 100, y, { steps: 8 })
  await expect
    .poll(() => viewport.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0)
  await page.mouse.up()

  await expect(header).toHaveAttribute("aria-selected", "true")
  await expect(header).toBeFocused()
  await expect(login).toHaveAttribute("aria-selected", "false")
  await expect(page).toHaveURL(/type=header$/)
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe("")

  await login.click()
  await expect(login).toHaveAttribute("aria-selected", "true")
  await expect(login).toBeFocused()
  await expect(page).toHaveURL(/type=login$/)
  await page.keyboard.press("ArrowRight")
  const signup = tab("Signup")
  await expect(signup).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(signup).toHaveAttribute("aria-selected", "true")
  await expect(page).toHaveURL(/type=signup$/)
})

test("blocks gallery separates filters and groups preview actions", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" })
  await openDocsPage(page, "/blocks")
  const intro = page.getByRole("heading", { name: "Blocks", exact: true })
  const filters = page.getByRole("tablist", { name: "Block type" })
  const providers = page.getByRole("navigation", { name: "Block provider" })
  const block = page.getByRole("region", { name: "login-01", exact: true })
  const heading = block.getByRole("heading", { name: "login-01", exact: true })
  const summary = block.locator("p").first()
  const action = block.getByRole("button", { name: "View block code" })
  const preview = block.locator('iframe[title="login-01 preview"]')
  await expect(preview.contentFrame().getByRole("main")).toBeVisible()

  const [
    introBox,
    filterBox,
    providerBox,
    headingBox,
    summaryBox,
    actionBox,
    previewBox,
  ] = await Promise.all(
    [intro, filters, providers, heading, summary, action, preview].map((item) =>
      item.boundingBox(),
    ),
  )

  if (
    !introBox ||
    !filterBox ||
    !providerBox ||
    !headingBox ||
    !summaryBox ||
    !actionBox ||
    !previewBox
  )
    throw new Error("Expected visible heading, filters, and first block parts")

  if (testInfo.project.use.isMobile) {
    expect(providerBox.y).toBeGreaterThan(filterBox.y + filterBox.height)
    expect(providerBox.x).toBeCloseTo(filterBox.x, 0)
  } else {
    expect(providerBox.x).toBeGreaterThan(filterBox.x + filterBox.width)
    expect(providerBox.y + providerBox.height / 2).toBeCloseTo(
      filterBox.y + filterBox.height / 2,
      0,
    )
  }

  const filtersBottom = Math.max(
    filterBox.y + filterBox.height,
    providerBox.y + providerBox.height,
  )

  const gapAfterFilters = headingBox.y - filtersBottom
  const gapAfterTitle = summaryBox.y - (headingBox.y + headingBox.height)
  const gapAfterActions = previewBox.y - (actionBox.y + actionBox.height)

  expect(gapAfterFilters).toBeGreaterThan(gapAfterTitle)
  expect(gapAfterActions).toBeGreaterThanOrEqual(0)
  expect(gapAfterActions).toBeLessThan(gapAfterFilters)
  expect(headingBox.x).toBeCloseTo(introBox.x, 0)
  expect(headingBox.x).toBeCloseTo(filterBox.x, 0)
  expect(Math.abs(previewBox.x - headingBox.x)).toBeLessThanOrEqual(2)
  await page.screenshot({
    path: testInfo.outputPath("blocks-gallery.png"),
    scale: "css",
  })
})

test("background sidebar overlays do not move gallery focus", async ({
  page,
}) => {
  await openDocsPage(page, "/blocks?type=sidebar")
  const tab = page.getByRole("tab", { name: "Sidebar", exact: true })
  await tab.focus()

  for (const name of ["sidebar-10", "sidebar-13"]) {
    const frame = page.locator(`iframe[title="${name} preview"]`)
    await tab.scrollIntoViewIfNeeded()
    await frame.evaluate((node) => node.setAttribute("loading", "eager"))
    await expect(
      frame.contentFrame().getByRole("main", { includeHidden: true }),
    ).toBeAttached()
    await expect(tab).toBeFocused()
    await expect(tab).toBeInViewport()

    await frame.scrollIntoViewIfNeeded()
    await expect(frame.contentFrame().getByRole("dialog").first()).toBeVisible()
    await expect(tab).toBeFocused()
  }
})

test("copy block installation and source from the gallery", async ({
  page,
  context,
}) => {
  test.setTimeout(60_000)

  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await openDocsPage(page, "/blocks?type=sidebar")
  const card = page.locator('section[aria-labelledby="block-sidebar-01"]')

  await card
    .getByRole("button", { name: "View block code", exact: true })
    .click()

  for (const [label, provider] of [
    ["Base UI", "base-ui"],
    ["Ark UI", "ark-ui"],
  ]) {
    await page
      .getByRole("navigation", { name: "Block provider" })
      .getByRole("link", { name: label })
      .click()
    await expect(card.getByRole("link", { name: "Documentation" })).toHaveCount(
      0,
    )
    await expect(card.locator("iframe")).toHaveAttribute(
      "src",
      provider === "ark-ui"
        ? "/blocks/sidebar-01?provider=ark-ui"
        : "/blocks/sidebar-01",
    )
    await card
      .getByRole("button", { name: /Copy CLI command|Command copied/ })
      .click()
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toMatch(
        new RegExp(
          `init --provider ${provider} &&\\s+.+@yopem-ui/cli add sidebar-01$`,
        ),
      )

    const url =
      provider === "ark-ui" ? "/r/ark-ui/sidebar-01.json" : "/r/sidebar-01.json"

    const item = registryItemSchema.parse(
      await (await page.request.get(url)).json(),
    )

    for (const file of item.files) {
      await card.getByRole("combobox", { name: "Source file" }).click()
      await page
        .getByRole("option", {
          name: file.target.split("/").pop(),
          exact: true,
        })
        .click()
      await expect(
        card.getByRole("button", { name: /^Copy @\/components/ }),
      ).toHaveCount(1)
      await card
        .getByRole("button", { name: `Copy ${file.target}`, exact: true })
        .click()
      await expect
        .poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toBe(file.content)
    }
  }
})

test("resize auth previews without losing input", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  await openDocsPage(page, "/blocks?type=login")
  const card = page.locator('section[aria-labelledby="block-login-01"]')
  const frame = card.frameLocator("iframe")
  const email = frame.getByLabel("Email", { exact: true })
  await expect(email).toBeVisible()

  const preview = page.frame({
    url: new URL("/blocks/login-01", page.url()).href,
  })

  if (!preview) throw new Error("Login preview frame is missing")

  await preview.waitForLoadState("networkidle")
  await email.fill("reader@example.com")

  for (const [label, width] of [
    ["Mobile", 390],
    ["Tablet", 768],
    ["Desktop", 1024],
  ] as const) {
    const button = card.getByRole("button", { name: label, exact: true })
    await button.click()
    await expect(button).toHaveAttribute("aria-pressed", "true")

    const actual = () =>
      frame
        .locator("html")
        .evaluate((el) => el.ownerDocument.defaultView?.innerWidth ?? 0)

    if (label === "Desktop")
      await expect.poll(actual).toBeGreaterThanOrEqual(width)
    else await expect.poll(actual).toBe(width)
    await expect(email).toHaveValue("reader@example.com")
  }

  expect(errors).toEqual([])
})

test("expand a gallery block to fullscreen", async ({ page }) => {
  await openDocsPage(page, "/blocks?type=signup")
  const card = page.locator('section[aria-labelledby="block-signup-02"]')

  const fullscreen = card.getByRole("button", {
    name: "Fullscreen",
    exact: true,
  })

  const toolbar = await fullscreen.boundingBox()

  for (const name of ["View block code", "Desktop", "Tablet", "Mobile"]) {
    const button = card.getByRole("button", { name, exact: true })
    const bounds = await button.boundingBox()
    expect(bounds?.y).toBe(toolbar?.y)

    if (name !== "View block code") await expect(button).toHaveText("")
  }

  await expect(fullscreen).toHaveText("")
  const preview = await card.locator("iframe").boundingBox()
  expect(toolbar && preview && toolbar.y + toolbar.height <= preview.y).toBe(
    true,
  )
  await fullscreen.click()
  await expect
    .poll(() =>
      page.evaluate(() => document.fullscreenElement?.getAttribute("title")),
    )
    .toBe("signup-02 preview")

  const content = card
    .frameLocator("iframe")
    .getByRole("main")
    .locator(":scope > :first-child")

  await expect
    .poll(() =>
      content.evaluate((node) => {
        const bounds = node.getBoundingClientRect()

        return bounds.top <= 1 && bounds.bottom >= window.innerHeight - 1
      }),
    )
    .toBe(true)
  await expect
    .poll(() =>
      content.locator(":scope > :first-child").evaluate((node) => {
        const bounds = node.getBoundingClientRect()
        const spaceBelow = Math.max(0, window.innerHeight - bounds.bottom)

        return Math.abs(bounds.top - spaceBelow)
      }),
    )
    .toBeLessThan(2)
  await page.evaluate(() => document.exitFullscreen())
  await expect(
    card.getByRole("button", { name: "Fullscreen", exact: true }),
  ).toBeVisible()
})
