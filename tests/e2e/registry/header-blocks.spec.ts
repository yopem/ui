import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

const headers = Array.from(
  { length: 10 },
  (_, index) => `header-${String(index + 1).padStart(2, "0")}`,
)

const menuName = /menu|navigation/i

for (const provider of ["base-ui", "ark-ui"]) {
  const ark = provider === "ark-ui"
  const prefix = ark ? "ark-ui/" : ""
  const query = ark ? "?provider=ark-ui" : ""

  test(`${provider} block gallery links to all ten headers`, async ({
    page,
  }) => {
    const response = await page.goto(`/blocks${query}`)
    expect(response?.status()).toBe(200)
    await expect(
      page.getByRole("button", { name: "Search documentation", exact: true }),
    ).toBeEnabled()
    await page.getByRole("tab", { name: "Header", exact: true }).click()
    const panel = page.getByRole("tabpanel", { name: "Header", exact: true })
    await expect(panel).toBeVisible()
    await expect(
      panel.getByRole("region", { name: /^header-\d+$/ }),
    ).toHaveCount(headers.length)
    await expect(
      panel.getByRole("region", { name: /^(login|signup|sidebar)-\d+$/ }),
    ).toHaveCount(0)

    for (const slug of headers) {
      const card = panel.getByRole("region", { name: slug, exact: true })
      await expect(
        card.getByRole("link", { name: "Documentation" }),
      ).toHaveAttribute("href", `/components/${prefix}${slug}`)
      await expect(
        card.getByRole("link", { name: `Open ${slug} preview` }),
      ).toHaveAttribute("href", `/blocks/${slug}${query}`)
    }
  })

  for (const slug of headers) {
    test(`${provider} ${slug} preview has usable navigation @a11y`, async ({
      page,
    }, testInfo) => {
      const docs = await openPreview(page, `${prefix}${slug}`)
      expect(docs?.status()).toBe(200)
      const preview = page.getByLabel(/live preview$/).first()
      await expect(
        preview
          .getByRole("navigation")
          .or(preview.getByRole("button", { name: menuName }))
          .first(),
      ).toBeVisible()

      const embedded = await new AxeBuilder({ page })
        .include('[aria-label$="live preview"]')
        .analyze()

      expect(embedded.violations).toEqual([])

      const demo = await page.goto(`/blocks/${slug}${query}`)
      expect(demo?.status()).toBe(200)
      const block = page.getByRole("main", { name: `${slug} preview` })

      await expect(
        block.getByRole("link", { name: "Acme Inc.", exact: true }),
      ).toBeVisible()

      const nav = block.getByRole("navigation", {
        name: "Primary",
        exact: true,
      })

      const mobileToggle = block.getByRole("button", { name: menuName }).first()
      const links = nav.getByRole("link")
      await expect(nav.or(mobileToggle).first()).toBeVisible()

      const mobile = testInfo.project.name === "mobile-chromium"
      const destination = links.first()

      if (mobile) {
        await expect(mobileToggle).toHaveAttribute("aria-expanded", "false")
        await expect(destination).toBeHidden()
        await mobileToggle.click()
        await expect(mobileToggle).toHaveAttribute("aria-expanded", "true")
        const controls = await mobileToggle.getAttribute("aria-controls")

        expect(controls).toMatch(/\S/)
        await expect(nav).toHaveAttribute("id", controls ?? "")
      } else {
        await expect(mobileToggle).toBeHidden()
      }

      await expect(destination).toBeInViewport()
      await expect(destination).toHaveAccessibleName(/\S/)
      await expect(destination).toHaveAttribute("href", /^(?!#?$)\S+/)
      await destination.focus()
      await expect(destination).toBeFocused()

      expect(
        await block.evaluate(
          (element) =>
            element.scrollWidth <= element.clientWidth + 1 &&
            document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      ).toBe(true)
      await page.screenshot({
        path: testInfo.outputPath(`${slug}.png`),
        animations: "disabled",
      })

      const href = await destination.getAttribute("href")

      if (!href) throw new Error("Missing navigation destination")

      const url = new URL(href, page.url())

      if (mobile) {
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual(
          [],
        )
        await page.keyboard.press("Escape")
        await expect(destination).toBeHidden()
        await expect(mobileToggle).toHaveAttribute("aria-expanded", "false")
        await expect(mobileToggle).toBeFocused()
        await page.keyboard.press("Enter")
        await expect(mobileToggle).toHaveAttribute("aria-expanded", "true")
        await page.keyboard.press("Tab")
        await expect(destination).toBeFocused()
        await page.keyboard.press("Enter")
        await expect(mobileToggle).toHaveAttribute("aria-expanded", "false")
        await expect(destination).toBeHidden()
      } else {
        await destination.click()
      }

      await expect(page).toHaveURL(url.href)
    })
  }
}
