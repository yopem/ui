import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { openDocsPage } from "./helpers"

test("header GitHub link supports keyboard navigation", async ({
  page,
}, testInfo) => {
  await openDocsPage(page, "/components/button")
  const link = page.getByRole("banner").getByRole("link", { name: "GitHub" })

  await expect(link).toBeVisible()
  await expect(link).toHaveAttribute("href", "https://github.com/yopem/ui")
  await link.focus()
  await expect(link).toBeFocused()
  await expect(link).toHaveAttribute("target", "_blank")
  await expect(link).toHaveAttribute("rel", "noopener noreferrer")
  await page.screenshot({ path: testInfo.outputPath("github-navigation.png") })
})

test("header action icons keep consistent dimensions", async ({
  page,
}, testInfo) => {
  await openDocsPage(page, "/components/button")
  const header = page.getByRole("banner")
  const search = header.getByRole("button", { name: "Search docs" })

  const theme = header.getByRole("button", {
    name: /^Switch to (light|dark) theme$/,
  })

  const github = header.getByRole("link", { name: "GitHub" })

  await expect(search).toBeEnabled()
  await expect(theme).toBeEnabled()

  for (const state of ["initial", "toggled"]) {
    const themeIcon = await theme.locator("svg").boundingBox()

    expect(themeIcon).not.toBeNull()

    for (const action of [search, theme, github]) {
      const icon = await action.locator("svg").boundingBox()

      expect(icon).not.toBeNull()
      expect(icon?.width).toBe(themeIcon?.width)
      expect(icon?.height).toBe(themeIcon?.height)
    }

    await header.screenshot({
      path: testInfo.outputPath(`header-icons-${state}.png`),
    })
    const previousLabel = await theme.getAttribute("aria-label")

    await theme.click()
    await expect(theme).not.toHaveAttribute("aria-label", previousLabel ?? "")
  }

  await search.click()
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(search).toBeFocused()
})

const groups = ["Setup", "Components", "Layout", "Typography", "Hooks"]

test("@a11y grouped navigation preserves inventory, keyboard collapse, and mobile dismissal", async ({
  page,
  request,
}, testInfo) => {
  const response = await request.get("/components.md")
  expect(response.status()).toBe(200)

  const componentHrefs =
    (await response.text()).match(/(?<=\]\()\/components\/[\w-]+(?=\.md\))/g) ??
    []

  expect(componentHrefs.length).toBeGreaterThan(0)

  await openDocsPage(page, "/components/button")

  const mobile = (page.viewportSize()?.width ?? 0) < 768
  const trigger = page.getByRole("button", { name: "Open navigation" })

  if (mobile) await trigger.click()

  const nav = mobile
    ? page
        .getByRole("dialog", { name: "Documentation" })
        .getByRole("navigation", { name: "Documentation", exact: true })
    : page
        .getByRole("complementary")
        .first()
        .getByRole("navigation", { name: "Documentation", exact: true })

  await expect(
    nav.getByRole("button", { name: "Blocks", exact: true }),
  ).toHaveCount(0)

  for (const group of groups) {
    await expect(
      nav.getByRole("button", { name: group, exact: true }),
    ).toHaveAttribute(
      "aria-expanded",
      group === "Components" ? "true" : "false",
    )
  }

  for (const group of groups) {
    const button = nav.getByRole("button", { name: group, exact: true })

    if ((await button.getAttribute("aria-expanded")) === "false")
      await button.click()
  }

  const layout = nav
    .locator('[data-slot="collapsible"]')
    .filter({ has: page.getByRole("button", { name: "Layout", exact: true }) })

  await expect(
    layout.getByRole("link", { name: "Absolute Center", exact: true }),
  ).toBeVisible()
  await expect(
    layout.getByRole("link", { name: "Button", exact: true }),
  ).toHaveCount(0)

  const hooks = nav
    .locator('[data-slot="collapsible"]')
    .filter({ has: page.getByRole("button", { name: "Hooks", exact: true }) })

  for (const href of [
    "/components/use-event-callback",
    "/components/use-highlighted-code",
    "/components/use-media-query",
  ])
    await expect(hooks.locator(`a[href="${href}"]`)).toHaveCount(1)

  const hrefs = await nav
    .getByRole("link")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")))

  expect(hrefs.filter((href) => href?.startsWith("/components/"))).toHaveLength(
    componentHrefs.length,
  )

  for (const href of componentHrefs) expect(hrefs).toContain(href)

  for (const href of [
    "/",
    "/components",
    "/docs/getting-started",
    "/docs/installation",
    "/docs/cli",
    "/docs/theming",
    "/docs/layout",
    "/docs/styling",
    "/docs/lint",
    "/llms.txt",
  ])
    expect(hrefs).toContain(href)
  await expect(
    nav.getByRole("link", { name: "Button", exact: true }),
  ).toHaveAttribute("aria-current", "page")
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

  const components = nav.getByRole("button", {
    name: "Components",
    exact: true,
  })

  await components.focus()
  await components.press("Enter")
  await expect(components).toHaveAttribute("aria-expanded", "false")
  await expect(
    nav.getByRole("link", { name: "Button", exact: true }),
  ).toBeHidden()
  await expect(components).toBeFocused()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await components.press("Space")
  await expect(components).toHaveAttribute("aria-expanded", "true")
  await nav.getByRole("link", { name: "Absolute Center", exact: true }).click()
  await expect(page).toHaveURL(/\/components\/absolute-center$/)

  if (mobile) {
    await expect(
      page.getByRole("dialog", { name: "Documentation" }),
    ).toBeHidden()
    await expect(trigger).toBeFocused()
    await trigger.click()
    await expect(
      nav.getByRole("button", { name: "Layout", exact: true }),
    ).toHaveAttribute("aria-expanded", "true")
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
  }

  await testInfo.attach("grouped-navigation", {
    body: await page.screenshot({ animations: "disabled" }),
    contentType: "image/png",
  })
})

for (const [path, previous, next] of [
  ["/docs/lint", "/docs/styling", "/components"],
  ["/components", "/docs/lint", "/components/accordion"],
  ["/components/tooltip", "/components/toolbar", "/components/absolute-center"],
  ["/components/wrap", "/components/vstack", "/components/blockquote"],
  ["/components/text", "/components/strong", "/components/use-event-callback"],
  ["/components/use-media-query", "/components/use-highlighted-code", null],
] as const) {
  test(`global page sequence at ${path}`, async ({ page }) => {
    await openDocsPage(page, path)

    const nav = page.getByRole("navigation", {
      name: "Documentation pages",
      exact: true,
    })

    for (const [direction, href] of [
      ["Previous", previous],
      ["Next", next],
    ] as const) {
      const link = nav.getByRole("link", { name: new RegExp(`^${direction}:`) })

      if (href) await expect(link).toHaveAttribute("href", href)
      else await expect(link).toHaveCount(0)
    }

    if (next) {
      const nextLink = nav.getByRole("link", { name: /^Next:/ })

      const nextName = (await nextLink.innerText()).replace(/^Next:\s*/, "")

      expect(nextName).toBeTruthy()
      await nextLink.click()
      await expect(page).toHaveURL(new RegExp(`${next}$`))
      await expect(
        page.getByRole("heading", { level: 1, name: nextName, exact: true }),
      ).toBeVisible()

      const mobile = (page.viewportSize()?.width ?? 0) < 768

      if (mobile)
        await page.getByRole("button", { name: "Open navigation" }).click()

      const sidebar = mobile
        ? page
            .getByRole("dialog", { name: "Documentation" })
            .getByRole("navigation", { name: "Documentation", exact: true })
        : page.getByRole("navigation", {
            name: "Documentation",
            exact: true,
          })

      await expect(sidebar.locator('[aria-current="page"]')).toHaveAttribute(
        "href",
        next,
      )
      await expect(
        sidebar.locator(
          '[data-slot="collapsible-trigger"][aria-expanded="true"]',
        ),
      ).toHaveCount(1)

      if (mobile) await page.keyboard.press("Escape")

      await page
        .getByRole("navigation", { name: "Documentation pages" })
        .getByRole("link", { name: /^Previous:/ })
        .click()
      await expect(page).toHaveURL(new RegExp(`${path}$`))
    }
  })
}

test("desktop sidebar pointer navigation leaves no focus ring", async ({
  page,
}) => {
  test.skip((page.viewportSize()?.width ?? 0) < 768, "Desktop sidebar only")
  await openDocsPage(page, "/components/button")

  const link = page
    .getByRole("complementary")
    .first()
    .getByRole("link", { name: "Calendar", exact: true })

  await link.click()
  await expect(page).toHaveURL(/\/components\/calendar$/)
  await expect(
    page.getByRole("button", { name: "Search docs", exact: true }),
  ).toBeEnabled()
  await expect(link).toHaveAttribute("aria-current", "page")
  await expect(link).not.toBeFocused()
})

test("desktop sidebar keyboard navigation keeps focused link", async ({
  page,
}) => {
  test.skip((page.viewportSize()?.width ?? 0) < 768, "Desktop sidebar only")
  await openDocsPage(page, "/components/button")

  const nav = page.getByRole("navigation", {
    name: "Documentation",
    exact: true,
  })

  const link = nav.getByRole("link", { name: "Calendar", exact: true })
  await link.focus()
  await link.press("Enter")
  await expect(page).toHaveURL(/\/components\/calendar$/)
  await expect(link).toBeFocused()
  await expect(link).toHaveAttribute("aria-current", "page")
  await page.keyboard.press("Tab")
  await expect(
    nav.getByRole("link", { name: "Card", exact: true }),
  ).toBeFocused()
})
