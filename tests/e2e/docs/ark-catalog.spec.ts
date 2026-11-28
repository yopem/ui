import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { registrySchema } from "@registry/schema"

import { openDocsPage } from "./helpers"

test("select providers, navigate the Ark catalog, and reload a component", async ({
  page,
}, testInfo) => {
  await openDocsPage(page, "/components/checkbox")
  const providers = page.getByRole("navigation", { name: "Component provider" })
  const base = providers.getByRole("link", { name: "Base UI" })
  const ark = providers.getByRole("link", { name: "Ark UI" })

  await expect(base).toHaveAttribute("aria-current", "page")
  await ark.focus()
  await ark.press("Enter")
  await expect(page).toHaveURL(/\/components\/ark-ui\/checkbox$/)
  await expect(ark).toHaveAttribute("aria-current", "page")

  const checkbox = page.getByRole("main").getByRole("checkbox").first()
  await checkbox.focus()
  await checkbox.press("Space")
  await expect(checkbox).toBeChecked()

  await page.reload()
  await expect(ark).toHaveAttribute("aria-current", "page")
  await expect(
    page
      .getByRole("main")
      .getByRole("heading", { name: "Checkbox", exact: true }),
  ).toBeVisible()

  await page.context().grantPermissions(["clipboard-read", "clipboard-write"])
  await page.getByRole("button", { name: /^Copy Checkbox.+ source$/ }).click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('from "@/components/ui/checkbox"')

  const results = await new AxeBuilder({ page })
    .include("#docs-content")
    .analyze()

  expect(results.violations).toEqual([])
  await page.screenshot({ path: testInfo.outputPath("ark-checkbox.png") })

  await base.click()
  await expect(page).toHaveURL(/\/components\/checkbox$/)
  await expect(base).toHaveAttribute("aria-current", "page")

  await openDocsPage(page, "/components")
  await ark.click()
  await expect(page).toHaveURL(/\/components\/ark-ui$/)
  await page
    .getByRole("main")
    .locator('a[href="/components/ark-ui/checkbox"]')
    .click()
  await expect(page).toHaveURL(/\/components\/ark-ui\/checkbox$/)
})

test("expose Ark installation, Markdown API, and catalog discovery", async ({
  request,
}) => {
  const [catalog, checkbox, sitemap, llms, registry, sidebar] =
    await Promise.all([
      request.get("/components/ark-ui.md"),
      request.get("/components/ark-ui/checkbox.md"),
      request.get("/sitemap.xml"),
      request.get("/llms.txt"),
      request.get("/r/ark-ui/registry.json"),
      request.get("/components/ark-ui/sidebar.md"),
    ])

  for (const response of [catalog, checkbox, sitemap, llms, registry, sidebar])
    expect(response.ok()).toBe(true)
  expect(checkbox.headers()["content-type"]).toContain("text/markdown")

  const markdownIndex = await catalog.text()
  const items = registrySchema.parse(await registry.json()).items

  for (const { name, type } of items) {
    if (type === "registry:ui" || type === "registry:hook")
      expect(markdownIndex, name).toContain(`](/components/ark-ui/${name}.md)`)
  }

  const source = await checkbox.text()
  expect(source).toContain("@/components/ui/checkbox")
  expect(source).toContain("--provider ark-ui")
  expect(source).toContain("/r/ark-ui/checkbox.json")
  expect(source).toMatch(/^### Checkbox\b/m)
  expect(source).toMatch(
    /onCheckedChange: [^\n]*CheckboxPrimitive\.CheckedChangeDetails/,
  )
  expect(await sitemap.text()).toContain("/components/ark-ui/checkbox</loc>")
  expect(await llms.text()).toContain("/components/ark-ui/checkbox.md")
})
