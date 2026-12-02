import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { z } from "zod"

const origin = "https://ui.yopem.com"

const catalogPath = "/components/ark-ui-svelte"

const registryPath = "/r/ark-ui-svelte"

const setupPaths = [
  "/docs/ark-ui-svelte/sveltekit",
  "/docs/ark-ui-svelte/astro",
]

const registryIndex = z.object({
  items: z.array(
    z.object({
      name: z.string(),
      type: z.string(),
      categories: z.array(z.string()),
    }),
  ),
})

test("publish Svelte docs and live previews only for a released native catalog @a11y", async ({
  page,
  request,
}, testInfo) => {
  test.setTimeout(600_000)

  const [llms, sitemap, catalog] = await Promise.all([
    request.get("/llms.txt"),
    request.get("/sitemap.xml"),
    request.get(`${catalogPath}.md`),
  ])

  const llmsText = await llms.text()
  const sitemapText = await sitemap.text()
  const base = await page.goto("/components")
  expect(base?.ok()).toBe(true)
  const providers = page.getByRole("navigation", { name: "Component provider" })

  const svelte = providers.getByRole("link", {
    name: "Ark UI Svelte",
    exact: true,
  })

  await expect(
    providers.getByRole("link", { name: "Base UI", exact: true }),
  ).toHaveAttribute("aria-current", "page")
  await expect(
    providers.getByRole("link", { name: "Ark UI", exact: true }),
  ).toHaveAttribute("href", "/components/ark-ui")

  if (!catalog.ok()) {
    expect(catalog.status()).toBe(404)
    await expect(svelte).toHaveCount(0)
    expect(llmsText).not.toContain(catalogPath)
    expect(sitemapText).not.toContain(catalogPath)

    for (const route of [catalogPath, `${catalogPath}/button`, ...setupPaths])
      expect((await request.get(route)).status(), route).toBe(404)

    return
  }

  expect(catalog.headers()["content-type"]).toContain("text/markdown")
  expect(llmsText).toContain(`](${origin}${catalogPath}.md)`)

  for (const route of [catalogPath, ...setupPaths])
    expect(sitemapText).toContain(`<loc>${origin}${route}</loc>`)

  await svelte.click()
  await expect(page).toHaveURL(new RegExp(`${catalogPath}$`))
  await expect(svelte).toHaveAttribute("aria-current", "page")

  for (const route of setupPaths) {
    const link = page.getByRole("main").locator(`a[href="${route}"]`)
    await expect(link).toBeVisible()
    const response = await request.get(`${route}.md`)
    expect(response.ok(), route).toBe(true)
    expect(await response.text()).toContain("--provider ark-ui-svelte")
  }

  const registry = await request.get(`${registryPath}/registry.json`)
  expect(registry.ok()).toBe(true)

  const items = registryIndex
    .parse(await registry.json())
    .items.filter(
      ({ type }) => type === "registry:ui" || type === "registry:hook",
    )

  expect(items.length).toBeGreaterThan(0)
  const indexText = await catalog.text()

  const catalogLinks = await page
    .getByRole("main")
    .locator(`a[href^="${catalogPath}/"]`)
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")))

  expect(new Set(catalogLinks)).toEqual(
    new Set(items.map(({ name }) => `${catalogPath}/${name}`)),
  )

  for (const { name, type, categories } of items) {
    const route = `${catalogPath}/${name}`
    const markdown = await request.get(`${route}.md`)
    const source = await markdown.text()
    expect(markdown.ok(), route).toBe(true)
    expect(source).toContain("```svelte")

    const importPath =
      type === "registry:hook"
        ? `../hooks/${name}`
        : categories.includes("blocks")
          ? `./blocks/${name}.svelte`
          : `./ui/${name}`

    expect(source).toContain(importPath)
    expect(source).not.toContain("@registry/")
    expect(source).toContain(`${registryPath}/${name}.json`)
    expect((await request.get(`${registryPath}/${name}.json`)).ok()).toBe(true)
    expect(indexText).toContain(`](${route}.md)`)
    expect(sitemapText).toContain(`<loc>${origin}${route}</loc>`)

    const response = await page.goto(route)
    expect(response?.ok(), route).toBe(true)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${origin}${route}`,
    )
    const preview = page.getByRole("region", { name: "Live preview" })
    await expect(preview.locator("[data-svelte-preview]")).toBeVisible()

    const results = await new AxeBuilder({ page })
      .include('[aria-label="Live preview"]')
      .analyze()

    expect(results.violations, route).toEqual([])
  }

  await page.screenshot({
    path: testInfo.outputPath("ark-ui-svelte-preview.png"),
  })
})

test("operate the native Checkbox preview and copy its Svelte source @a11y", async ({
  page,
}, testInfo) => {
  const route = `${catalogPath}/checkbox`
  const response = await page.goto(route)

  if (response?.status() === 404) {
    await expect(
      page.getByRole("region", { name: "Live preview" }),
    ).toHaveCount(0)

    return
  }

  expect(response?.ok()).toBe(true)
  const preview = page.getByRole("region", { name: "Live preview" })
  const checkbox = preview.getByRole("checkbox", { name: "Send order updates" })
  await checkbox.focus()
  await checkbox.press("Space")
  await expect(checkbox).toBeChecked()
  expect(
    (
      await new AxeBuilder({ page })
        .include('[aria-label="Live preview"]')
        .analyze()
    ).violations,
  ).toEqual([])
  await preview.getByText("Send order updates").click()
  await expect(checkbox).not.toBeChecked()

  await page.context().grantPermissions(["clipboard-read", "clipboard-write"])
  await page
    .getByRole("button", { name: "Copy Checkbox Svelte source" })
    .click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('import { Checkbox } from "./ui/checkbox"')
  await page.screenshot({
    path: testInfo.outputPath("ark-ui-svelte-checkbox.png"),
  })

  const search = page.getByRole("button", { name: "Search docs", exact: true })
  await search.click()
  const dialog = page.getByRole("dialog")
  await dialog.locator("input").fill("Ark UI Svelte catalog")
  await expect(dialog.locator(`a[href="${catalogPath}"]`)).toBeVisible()
})
