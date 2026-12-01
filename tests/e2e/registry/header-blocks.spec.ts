import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const headers = Array.from(
  { length: 10 },
  (_, index) => `header-${String(index + 1).padStart(2, "0")}`,
)

const menuName = /menu|navigation/i

test("gallery preview is isolated and keeps mobile navigation usable", async ({
  page,
}) => {
  test.setTimeout(60_000)
  await page.emulateMedia({ colorScheme: "light" })
  await page.goto("/blocks?type=header")

  const themeToggle = page
    .getByRole("button", { name: "Switch to dark theme" })
    .first()

  await expect(themeToggle).toBeEnabled({ timeout: 30_000 })

  const card = page.getByRole("region", { name: "header-01", exact: true })
  const mobile = card.getByRole("button", { name: "Mobile", exact: true })
  await expect(async () => {
    if ((await mobile.getAttribute("aria-pressed")) !== "true")
      await mobile.click()
    await expect(mobile).toHaveAttribute("aria-pressed", "true", {
      timeout: 1_000,
    })
  }).toPass({ timeout: 15_000 })

  const frame = card.locator('iframe[title="header-01 preview"]')
  const preview = frame.contentFrame().getByRole("main")
  await expect(preview).toBeVisible()
  expect(
    await frame.evaluate(
      (element) =>
        element instanceof HTMLIFrameElement &&
        element.contentDocument === null,
    ),
  ).toBe(true)

  const toggle = preview.getByRole("button", { name: menuName }).first()
  await expect(async () => {
    if ((await toggle.getAttribute("aria-expanded")) !== "true")
      await toggle.press("Enter")
    await expect(toggle).toHaveAttribute("aria-expanded", "true", {
      timeout: 1_000,
    })
  }).toPass({ timeout: 15_000 })
  await expect(
    preview
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link")
      .first(),
  ).toBeVisible()

  await themeToggle.click()
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await frame.scrollIntoViewIfNeeded()
  await expect(frame.contentFrame().locator("html")).toHaveAttribute(
    "data-theme",
    "dark",
  )
})

for (const provider of ["base-ui", "ark-ui"]) {
  const ark = provider === "ark-ui"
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
      ).toHaveCount(0)
      await expect(
        card.getByRole("link", { name: `Open ${slug} preview` }),
      ).toHaveAttribute("href", `/blocks/${slug}${query}`)
    }
  })

  for (const slug of headers) {
    test(`${provider} ${slug} preview has usable navigation @a11y`, async ({
      page,
    }, testInfo) => {
      test.setTimeout(60_000)

      const demo = await page.goto(`/blocks/${slug}${query}`, {
        waitUntil: "domcontentloaded",
      })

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
        await expect(async () => {
          if ((await mobileToggle.getAttribute("aria-expanded")) !== "true")
            await mobileToggle.click()
          await expect(mobileToggle).toHaveAttribute("aria-expanded", "true", {
            timeout: 1_000,
          })
        }).toPass({ timeout: 15_000 })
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
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

      if (mobile) {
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
