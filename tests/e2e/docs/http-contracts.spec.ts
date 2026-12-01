import { expect, test } from "@playwright/test"
import { registryItemSchema, registrySchema } from "@registry/schema"
import { z } from "zod"

const siteUrl = "https://ui.yopem.com"

const documentationSchema = z.object({
  name: z.string(),
  usage: z.string().min(1),
  parts: z.array(z.object({ name: z.string().min(1) })),
  installation: z.object({
    files: z.array(z.object({ path: z.string(), target: z.string() })).min(1),
    registryDependencies: z.array(z.string()),
  }),
})

test("machine-readable documentation exposes formats and public resources", async ({
  request,
}, testInfo) => {
  const bodies = new Map<string, string>()

  for (const [url, contentType] of [
    ["/components.md", "text/markdown"],
    ["/components/button.md", "text/markdown"],
    ["/components/aspect-ratio.md", "text/markdown"],
    ["/components/list.md", "text/markdown"],
    ["/components/strong.md", "text/markdown"],
    ["/components/figcaption.md", "text/markdown"],
    ["/docs/installation.md", "text/markdown"],
    ["/docs/styling.md", "text/markdown"],
    ["/docs/lint.md", "text/markdown"],
    ["/index.md", "text/markdown"],
    ["/llms.txt", "text/plain"],
    ["/sitemap.xml", "application/xml"],
  ]) {
    const response = await request.get(url)
    expect(response.status(), url).toBe(200)
    expect(response.headers()["content-type"], url).toContain(contentType)
    const body = await response.text()
    expect(body.trim(), url).not.toBe("")

    if (contentType === "text/markdown") expect(body, url).toMatch(/^# /)
    bodies.set(url, body)
  }

  const llms = bodies.get("/llms.txt") ?? ""

  const links = [...llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(
    (match) => new URL(match[1]),
  )

  expect(links.length).toBeGreaterThan(0)

  for (const link of links) expect(link.origin).toBe("https://ui.yopem.com")
  const paths = links.map((link) => link.pathname)

  for (const path of [
    "/components/button.md",
    "/components/aspect-ratio.md",
    "/components/list.md",
    "/components/strong.md",
    "/components/figcaption.md",
    "/docs/cli.md",
    "/docs/layout.md",
    "/docs/theming.md",
    "/docs/lint.md",
    "/r/registry.json",
    "/r/docs/button.json",
    "/schema/registry-item.json",
  ])
    expect(paths).toContain(path)

  expect(bodies.get("/sitemap.xml")).toContain(
    "<loc>https://ui.yopem.com/docs/lint</loc>",
  )
  expect(bodies.get("/docs/installation.md")).not.toContain(
    "<InstallationCommands />",
  )

  for (const command of [
    "bunx --bun @yopem-ui/cli init",
    "npx @yopem-ui/cli init",
    "pnpm dlx @yopem-ui/cli init",
    "yarn dlx @yopem-ui/cli init",
  ])
    expect(llms).toContain(command)
  expect(llms).not.toContain("bunx @yopem-ui/cli")

  for (const path of paths.filter((path) => path.startsWith("/schema/"))) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    expect(response.headers()["content-type"], path).toContain(
      "application/json",
    )
    expect(
      z.object({ type: z.literal("object") }).parse(await response.json()).type,
    ).toBe("object")
  }

  await testInfo.attach("llms-current-guidance", {
    body: llms,
    contentType: "text/plain",
  })
})

test("message publishes installable source and documentation links", async ({
  request,
}, testInfo) => {
  const paths = [
    "/r/registry.json",
    "/r/message.json",
    "/r/docs/message.json",
    "/components/message.md",
    "/llms.txt",
    "/sitemap.xml",
  ] as const

  const [inventory, item, api, markdown, llms, sitemap] = await Promise.all(
    paths.map(async (path) => {
      const response = await request.get(path)

      expect(response.status(), path).toBe(200)

      return response.text()
    }),
  )

  expect(registrySchema.parse(JSON.parse(inventory)).items).toContainEqual(
    expect.objectContaining({ name: "message", type: "registry:ui" }),
  )

  const component = registryItemSchema.parse(JSON.parse(item))

  expect(component.categories).toContain("display")
  expect(component.registryDependencies).toEqual(["base"])
  expect(component.files).toEqual([
    expect.objectContaining({
      target: "@/components/ui/message.tsx",
      content: expect.stringContaining('from "@/lib/stylex"'),
    }),
  ])
  expect(
    documentationSchema
      .parse(JSON.parse(api))
      .parts.map(({ name }) => name)
      .toSorted(),
  ).toEqual([
    "Message",
    "MessageAvatar",
    "MessageContent",
    "MessageFooter",
    "MessageGroup",
    "MessageHeader",
  ])
  expect(markdown).toContain('from "@/components/ui/message"')
  expect(llms).toContain("https://ui.yopem.com/components/message.md")
  expect(sitemap).toContain(
    "<loc>https://ui.yopem.com/components/message</loc>",
  )
  await testInfo.attach("message-registry-api.json", {
    body: api,
    contentType: "application/json",
  })
})

test("public registry inventory ships source, dependencies, and documentation", async ({
  request,
}, testInfo) => {
  test.setTimeout(120_000)
  const response = await request.get("/r/registry.json")
  expect(response.status()).toBe(200)
  expect(response.headers()["content-type"]).toContain("application/json")
  const registry = registrySchema.parse(await response.json())
  expect(registry.items.length).toBeGreaterThan(0)
  const names = registry.items.map((item) => item.name)

  for (const name of [
    "container",
    "file-upload",
    "clipboard",
    "codeblock",
    "marquee",
    "pre",
    "rating",
    "sidebar",
    "theme",
    "use-event-callback",
    "use-highlighted-code",
    "use-media-query",
  ])
    expect(names).toContain(name)
  const llms = await (await request.get("/llms.txt")).text()
  const sitemap = await (await request.get("/sitemap.xml")).text()

  for (const entry of registry.items) {
    const itemResponse = await request.get(`/r/${entry.name}.json`)
    expect(itemResponse.status(), entry.name).toBe(200)
    expect(itemResponse.headers()["content-type"], entry.name).toContain(
      "application/json",
    )
    const item = registryItemSchema.parse(await itemResponse.json())
    expect(item.name).toBe(entry.name)
    expect(item.type).toBe(entry.type)

    if (item.name.startsWith("use-")) expect(item.type).toBe("registry:hook")
    expect(item.registryDependencies).toEqual(entry.registryDependencies)
    expect(item.files.map(({ path, target }) => ({ path, target }))).toEqual(
      entry.files.map(({ path, target }) => ({ path, target })),
    )

    for (const dependency of item.registryDependencies)
      expect(names).toContain(dependency)

    for (const file of item.files) {
      expect(file.content?.trim(), `${item.name}/${file.path}`).toBeTruthy()
      expect(file.content, `${item.name}/${file.path}`).not.toContain(
        "@registry/",
      )
    }

    if (item.type === "registry:ui" || item.type === "registry:hook") {
      const target =
        item.type === "registry:hook"
          ? `@/hooks/${item.name}.ts`
          : item.categories.includes("blocks")
            ? `@/components/blocks/${item.name}.tsx`
            : `@/components/ui/${item.name}.tsx`

      expect(item.files).toEqual(
        expect.arrayContaining([expect.objectContaining({ target })]),
      )
    }

    if (item.name === "codeblock") expect(item.categories).toContain("display")

    if (item.name === "pre") expect(item.categories).toContain("typography")

    if (item.name === "use-highlighted-code")
      expect(item.categories).toContain("hooks")

    if (item.name === "container")
      expect(item.registryDependencies).toContain("base")

    if (
      [
        "clipboard",
        "file-upload",
        "codeblock",
        "marquee",
        "rating",
        "sidebar",
        "theme",
      ].includes(item.name)
    ) {
      expect(item.registryDependencies, item.name).toContain(
        "use-event-callback",
      )

      for (const dependency of item.dependencies)
        expect(dependency).not.toMatch(/^@base-ui\/utils(?:@|$)/)

      for (const file of item.files)
        expect(file.content).not.toContain("@base-ui/utils")
    }

    if (item.categories.includes("blocks")) continue

    const docsResponse = await request.get(`/r/docs/${item.name}.json`)
    expect(docsResponse.status(), item.name).toBe(200)
    expect(docsResponse.headers()["content-type"], item.name).toContain(
      "application/json",
    )
    const docs = documentationSchema.parse(await docsResponse.json())
    expect(docs.name).toBe(item.name)
    expect(docs.installation.files).toEqual(
      item.files.map(({ path, target }) => ({ path, target })),
    )
    expect(docs.installation.registryDependencies).toEqual(
      item.registryDependencies,
    )

    if (item.type === "registry:ui" || item.type === "registry:hook")
      expect(docs.parts.length, item.name).toBeGreaterThan(0)
  }

  const index = await request.get("/components.md")
  expect(index.status()).toBe(200)

  const paths = [
    ...(await index.text()).matchAll(/\]\((\/components\/[a-z0-9-]+\.md)\)/g),
  ].map((match) => match[1])

  expect(paths.length).toBeGreaterThan(0)

  for (const item of registry.items) {
    if (
      !item.categories.includes("blocks") &&
      (item.type === "registry:ui" || item.type === "registry:hook")
    )
      expect(paths, item.name).toContain(`/components/${item.name}.md`)
  }

  for (const path of paths) {
    expect(llms, path).toContain(`https://ui.yopem.com${path}`)
    expect(sitemap, path).toContain(
      `<loc>https://ui.yopem.com${path.slice(0, -3)}</loc>`,
    )
    const docs = await request.get(path)
    expect(docs.status(), path).toBe(200)
    const examples = (await docs.text()).split("## API reference")[0]
    expect(examples, path).not.toContain("@registry/")

    expect(examples, path).toMatch(/from "@\/(?:components\/ui|hooks)\//)
  }

  for (const name of names.filter((name) => name.startsWith("use-"))) {
    const docs = await request.get(`/components/${name}.md`)
    expect(await docs.text()).toContain(`from "@/hooks/${name}"`)
  }

  const removed = await request.get("/r/paragraph.json")
  expect(removed.status()).toBe(404)
  await testInfo.attach("checked-public-registry", {
    body: JSON.stringify({ names, paths }, null, 2),
    contentType: "application/json",
  })
})

test("numbered blocks publish previews, not component documentation", async ({
  request,
}, testInfo) => {
  test.setTimeout(120_000)

  const [llms, sitemap] = await Promise.all(
    ["/llms.txt", "/sitemap.xml"].map(async (path) => {
      const response = await request.get(path)
      expect(response.status(), path).toBe(200)

      return response.text()
    }),
  )

  const removedPaths: string[] = []

  for (const prefix of ["", "ark-ui/"]) {
    const markdownIndex = prefix ? "/components/ark-ui.md" : "/components.md"

    const [registryResponse, markdownResponse, docsIndexResponse] =
      await Promise.all([
        request.get(`/r/${prefix}registry.json`),
        request.get(markdownIndex),
        request.get(`/r/${prefix}docs.json`),
      ])

    expect(registryResponse.status()).toBe(200)
    expect(markdownResponse.status()).toBe(200)
    expect(docsIndexResponse.status()).toBe(200)

    const { items } = registrySchema.parse(await registryResponse.json())
    const blocks = items.filter((item) => item.categories.includes("blocks"))
    expect(blocks.length).toBeGreaterThan(0)
    const markdown = await markdownResponse.text()

    const docsIndex = z
      .array(z.object({ name: z.string() }))
      .parse(await docsIndexResponse.json())

    for (const { name } of blocks) {
      if (!prefix) {
        const preview = `${siteUrl}/blocks/${name}`
        expect(llms, preview).toContain(`](${preview})`)
        expect(sitemap, preview).toContain(`<loc>${preview}</loc>`)
      }

      const page = `/components/${prefix}${name}`
      expect(markdown).not.toContain(`](${page}.md)`)
      expect(llms).not.toContain(`](${siteUrl}${page}.md)`)
      expect(sitemap).not.toContain(`<loc>${siteUrl}${page}</loc>`)
      expect(docsIndex).not.toContainEqual(expect.objectContaining({ name }))

      await Promise.all(
        [page, `${page}.md`, `/r/${prefix}docs/${name}.json`].map(
          async (path) => {
            const response = await request.get(path, { maxRedirects: 0 })
            expect(response.status(), path).toBe(404)
            removedPaths.push(path)
          },
        ),
      )
    }
  }

  await testInfo.attach("removed-block-docs", {
    body: JSON.stringify(removedPaths.toSorted(), null, 2),
    contentType: "application/json",
  })
})

test("retired dashboard blocks are not published", async ({
  request,
}, testInfo) => {
  const names = Array.from(
    { length: 5 },
    (_, index) => `dashboard-0${index + 1}`,
  )

  const checkedPaths: string[] = []

  for (const path of ["/llms.txt", "/sitemap.xml"]) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    const body = await response.text()

    for (const name of names)
      expect(body, path).not.toContain(`/blocks/${name}`)
    checkedPaths.push(path)
  }

  for (const [prefix, query] of [
    ["", ""],
    ["ark-ui/", "?provider=ark-ui"],
  ]) {
    const inventoryPath = `/r/${prefix}registry.json`
    const response = await request.get(inventoryPath)
    expect(response.status(), inventoryPath).toBe(200)
    const { items, version } = registrySchema.parse(await response.json())
    const publishedNames = items.map(({ name }) => name)
    checkedPaths.push(inventoryPath)

    for (const name of names) {
      expect(publishedNames, inventoryPath).not.toContain(name)

      for (const path of [
        `/r/${prefix}${name}.json`,
        `/r/${version}/${prefix}${name}.json`,
        `/blocks/${name}${query}`,
      ]) {
        const missing = await request.get(path, { maxRedirects: 0 })
        expect(missing.status(), path).toBe(404)
        checkedPaths.push(path)
      }
    }
  }

  await testInfo.attach("retired-dashboard-paths", {
    body: JSON.stringify(checkedPaths, null, 2),
    contentType: "application/json",
  })
})

test("dynamic documentation routes return real 404 responses", async ({
  request,
}) => {
  for (const url of [
    "/components/missing.md",
    "/docs/missing.md",
    "/components/missing",
    "/examples",
    "/examples/p-button-1",
  ]) {
    const response = await request.get(url)
    expect(response.status(), url).toBe(404)
  }
})

for (const javaScriptEnabled of [true, false]) {
  test.describe(`missing component recovery with JavaScript ${javaScriptEnabled ? "enabled" : "disabled"}`, () => {
    test.use({ javaScriptEnabled })

    test("missing components provide a usable recovery link", async ({
      page,
    }) => {
      await page.goto("/components/missing")
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible()

      const browse = page.getByRole("main").getByRole("link", {
        name: "Browse components",
        exact: true,
      })

      await expect(browse).toHaveAttribute("href", "/components")
      await browse.click()
      await expect(page).toHaveURL(/\/components$/)
    })
  })
}

test("legacy StyleX route redirects to components", async ({ request }) => {
  const redirect = await request.get("/stylex", { maxRedirects: 0 })
  expect(redirect.status()).toBeGreaterThanOrEqual(300)
  expect(redirect.status()).toBeLessThan(400)
  expect(redirect.headers().location).toBe("/components")
})

test("Open Graph metadata points to a cacheable static PNG", async ({
  page,
  request,
}) => {
  await page.goto("/components/button")

  const imageUrl = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content")

  expect(imageUrl).toBe("https://ui.yopem.com/og/components/button.png")
  const response = await request.get("/og/components/button.png")

  expect(response.status()).toBe(200)
  expect(response.headers()["content-type"]).toBe("image/png")
  expect(response.headers()["cache-control"]).toContain("max-age=86400")
  expect(response.headers()["x-content-type-options"]).toBe("nosniff")
  const image = await response.body()
  expect([...image.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10])
})

test("static navigation needs no server functions", async ({ page }) => {
  await page.route("**/_server/**", (route) => route.abort())
  await page.goto("/components/button")
  await page.getByRole("link", { name: "UI", exact: true }).click()
  await page.waitForURL((url) => url.pathname === "/")
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
  await page.getByRole("button", { name: "Search documentation" }).click()
  const search = page.getByRole("dialog", { name: "Search documentation" })
  await expect(search).toBeVisible()
  await expect(search.getByRole("searchbox")).toBeFocused()
  await search.getByRole("searchbox").fill("Accordion")
  await search
    .getByRole("link", { name: "Accordion", exact: true })
    .first()
    .click()
  await expect(
    page.getByRole("heading", { name: "Accordion", level: 1 }),
  ).toBeVisible()
  await expect(
    page.getByRole("button", { name: "Copy Accordion usage", exact: true }),
  ).toBeEnabled()
})
