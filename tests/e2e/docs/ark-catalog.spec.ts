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
  const ark = providers.getByRole("link", { name: "Ark UI", exact: true })

  await expect(base).toHaveAttribute("aria-current", "page")
  await ark.focus()
  await ark.press("Enter")
  await expect(page).toHaveURL(/\/components\/ark-ui\/checkbox$/)
  await expect(
    page.getByRole("button", { name: "Search docs", exact: true }),
  ).toBeEnabled()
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
  const instructions = await llms.text()

  const canonicalUrls = new Set(
    Array.from(
      (await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
      ([, url]) => url,
    ),
  )

  const items = registrySchema.parse(await registry.json()).items
  const catalogUrl = "https://ui.yopem.com/components/ark-ui"

  expect(sitemap.headers()["content-type"]).toContain("application/xml")
  expect(llms.headers()["content-type"]).toContain("text/plain")
  expect(canonicalUrls.has(catalogUrl)).toBe(true)
  expect(instructions).toContain(`](${catalogUrl}.md)`)

  for (const runner of ["bunx --bun", "npx", "pnpm dlx", "yarn dlx"])
    expect(instructions).toContain(
      `\`\`\`sh\n${runner} @yopem-ui/cli init --provider ark-ui\n\`\`\``,
    )

  for (const { name, type, categories } of items) {
    if (categories.includes("blocks")) continue

    if (type !== "registry:ui" && type !== "registry:hook") continue

    expect(markdownIndex, name).toContain(`](/components/ark-ui/${name}.md)`)
    expect(instructions, name).toContain(`](${catalogUrl}/${name}.md)`)
    expect(canonicalUrls.has(`${catalogUrl}/${name}`), name).toBe(true)
  }

  const source = await checkbox.text()
  expect(source).toContain("@/components/ui/checkbox")
  expect(source).toContain("--provider ark-ui")
  expect(source).toContain("/r/ark-ui/checkbox.json")
  expect(source).toMatch(/^### Checkbox\b/m)
  expect(source).toMatch(
    /onCheckedChange: [^\n]*CheckboxPrimitive\.CheckedChangeDetails/,
  )
})

test("publish copyable provider previews and shared fallback", async ({
  request,
}) => {
  const cases = [
    ["/components/toast.md", "toast", /toastManager\.add\(/],
    ["/components/ark-ui/toast.md", "toast", /toastManager\.create\(/],
    ["/components/ark-ui/form.md", "form", /new FormData\(/],
    ["/components/ark-ui/select.md", "select", /\bcreateListCollection\b/],
    ["/components/ark-ui/tooltip.md", "tooltip", /\basChild\b/],
    [
      "/components/ark-ui/autocomplete.md",
      "autocomplete",
      /\bonInputValueChange\b/,
    ],
    ["/components/ark-ui/text.md", "text", /<Text\b/],
  ] as const

  for (const [path, name, expectedApi] of cases) {
    const response = await request.get(path)
    expect(response.ok(), path).toBe(true)
    const markdown = await response.text()
    const preview = markdown.match(/## Preview\s+```tsx\n([\s\S]*?)\n```/)?.[1]
    expect(preview, path).toContain(`from "@/components/ui/${name}"`)
    expect(preview, path).toMatch(expectedApi)
    expect(preview, path).not.toContain("@registry/")

    if (path.startsWith("/components/ark-ui/"))
      expect(preview, path).not.toContain("@base-ui/react")
  }
})
