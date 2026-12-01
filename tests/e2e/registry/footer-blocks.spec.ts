import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const footers = Array.from(
  { length: 10 },
  (_, index) => `footer-${String(index + 1).padStart(2, "0")}`,
)

for (const provider of ["base-ui", "ark-ui"]) {
  const query = provider === "ark-ui" ? "?provider=ark-ui" : ""

  test(`${provider} gallery filters and opens all ten footer blocks`, async ({
    page,
  }) => {
    test.setTimeout(60_000)

    const galleryQuery = provider === "ark-ui" ? "&provider=ark-ui" : ""

    const response = await page.goto(`/blocks?type=login${galleryQuery}`, {
      waitUntil: "domcontentloaded",
    })

    expect(response?.status()).toBe(200)
    await expect(
      page.getByRole("button", { name: "Search documentation", exact: true }),
    ).toBeEnabled()
    await page.getByRole("tab", { name: "Footer", exact: true }).click()

    const panel = page.getByRole("tabpanel", { name: "Footer", exact: true })
    await expect(panel.getByRole("region")).toHaveCount(footers.length)

    for (const slug of footers) {
      const card = panel.getByRole("region", { name: slug, exact: true })
      await expect(
        card.getByRole("link", { name: "Documentation" }),
      ).toHaveCount(0)
      await expect(
        card.getByRole("link", { name: `Open ${slug} preview`, exact: true }),
      ).toHaveAttribute("href", `/blocks/${slug}${query}`)
    }

    const frame = panel.locator('iframe[title="footer-01 preview"]')
    await expect(frame).toHaveAttribute("src", `/blocks/footer-01${query}`)
    await frame.scrollIntoViewIfNeeded()
    await expect(
      frame.contentFrame().getByRole("contentinfo").getByRole("navigation"),
    ).toBeVisible({ timeout: 20_000 })
    await panel.getByRole("link", { name: "Open footer-01 preview" }).click()
    await expect(page).toHaveURL(`/blocks/footer-01${query}`)
    await expect(
      page.getByRole("contentinfo").getByRole("navigation"),
    ).toBeVisible()
  })

  for (const slug of footers) {
    test(`${provider} ${slug} fits its viewport and exposes accessible links @a11y`, async ({
      page,
    }, testInfo) => {
      test.setTimeout(60_000)

      const theme = testInfo.project.use.isMobile ? "dark" : "light"
      await page.addInitScript(
        (value) => localStorage.setItem("yopem-ui-theme", value),
        theme,
      )

      const response = await page.goto(`/blocks/${slug}${query}`, {
        waitUntil: "domcontentloaded",
      })

      expect(response?.status()).toBe(200)
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme)

      const footer = page.getByRole("contentinfo")
      await expect(footer).toBeVisible()
      const navigation = footer.getByRole("navigation")
      await expect(navigation.first()).toBeVisible()

      for (const group of await navigation.all()) {
        await expect(group).toHaveAccessibleName(/\S/)
        await expect(group.getByRole("link").first()).toBeVisible()
      }

      const links = footer.getByRole("link")
      await expect(links.nth(1)).toBeVisible()

      for (const link of await links.all()) {
        await expect(link).toHaveAccessibleName(/\S/)
        await expect(link).toHaveAttribute(
          "href",
          /^(?:https?:\/\/[^\s/]+|\/(?!\/))/,
        )
      }

      await page.waitForLoadState("load")
      await page.waitForFunction(() => document.fonts.status === "loaded")

      const first = links.first()
      const second = links.nth(1)
      await expect(async () => {
        await first.press("Tab")
        await expect(second).toBeFocused({ timeout: 1_000 })
        await page.keyboard.press("Shift+Tab")
        await expect(first).toBeFocused({ timeout: 1_000 })
      }).toPass({ timeout: 10_000 })

      await expect
        .poll(() =>
          footer.evaluate((element) => {
            const width = document.documentElement.clientWidth
            const bounds = element.getBoundingClientRect()

            return (
              document.documentElement.scrollWidth <= width + 1 &&
              element.scrollWidth <= element.clientWidth + 1 &&
              bounds.left >= -1 &&
              bounds.right <= width + 1 &&
              Array.from(element.querySelectorAll("a")).every((link) => {
                const linkBounds = link.getBoundingClientRect()

                return linkBounds.left >= -1 && linkBounds.right <= width + 1
              })
            )
          }),
        )
        .toBe(true)
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      await page.screenshot({
        path: testInfo.outputPath(`${slug}-${theme}.png`),
        animations: "disabled",
        fullPage: true,
      })
    })
  }
}
