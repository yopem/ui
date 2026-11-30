import { expect, test } from "@playwright/test"

for (let index = 1; index <= 16; index++) {
  const slug = `sidebar-${String(index).padStart(2, "0")}`
  test(`${slug} fits its standalone viewport`, async ({ page }, testInfo) => {
    await page.goto(`/blocks/${slug}`)
    const workspace = page.getByRole("region", { name: "Workspace" })
    await expect(workspace).toBeVisible()

    if (index === 13) await expect(page.getByRole("dialog")).toBeVisible()
    const width = page.viewportSize()?.width ?? 0
    const bounds = await workspace.boundingBox()
    expect(bounds).not.toBeNull()

    if (!bounds) throw new Error("Workspace is missing")
    expect(bounds.x).toBeGreaterThanOrEqual(-1)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1)

    if (width >= 800 && index !== 13) {
      const panel = page.locator('[data-slot="sidebar-container"]').first()
      const nav = await panel.boundingBox()

      if (!nav) throw new Error("Desktop sidebar is missing")

      if (index === 14)
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(nav.x + 1)
      else expect(nav.x + nav.width).toBeLessThanOrEqual(bounds.x + 1)
    }

    await page.screenshot({
      path: testInfo.outputPath(`${slug}.png`),
      animations: "disabled",
    })
  })
}

test("gallery keeps desktop sidebar compositions visible and offers a mobile preview", async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000)
  await page.goto("/blocks?type=sidebar")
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
