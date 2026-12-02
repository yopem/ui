import { expect, test, type Locator } from "@playwright/test"

test.describe.configure({ timeout: 60_000 })

const hydrationTimeout = 40_000

async function expectCentered(block: Locator) {
  await expect(block).toBeVisible({ timeout: hydrationTimeout })
  await expect
    .poll(() =>
      block.evaluate((element) => {
        const viewport = element.ownerDocument.documentElement
        const { x, y, width, height } = element.getBoundingClientRect()

        return Math.max(
          Math.abs(x + width / 2 - viewport.clientWidth / 2),
          Math.abs(y + height / 2 - viewport.clientHeight / 2),
        )
      }),
    )
    .toBeLessThanOrEqual(2)
}

for (const provider of ["base-ui", "ark-ui"]) {
  const query = provider === "ark-ui" ? "?provider=ark-ui" : ""
  const galleryQuery = provider === "ark-ui" ? "&provider=ark-ui" : ""

  test(`${provider} centers a page section in the gallery and fullscreen`, async ({
    page,
  }, testInfo) => {
    test.setTimeout(90_000)
    await page.goto(`/blocks?type=profile${galleryQuery}`)

    const gallery = page.getByRole("tabpanel", { name: "Profile", exact: true })
    await expect(gallery).toBeVisible({ timeout: hydrationTimeout })

    const card = gallery.getByRole("region", {
      name: "profile-01",
      exact: true,
    })

    const frame = card.locator('iframe[title="profile-01 preview"]')
    await expect(frame).toHaveAttribute("src", `/blocks/profile-01${query}`)
    await frame.scrollIntoViewIfNeeded()

    const preview = frame
      .contentFrame()
      .getByRole("main", { name: "profile-01 preview" })

    await expect(preview).toHaveAttribute("data-provider", provider, {
      timeout: hydrationTimeout,
    })

    const profile = preview.locator('[data-slot="card"]')
    await expectCentered(profile)
    await page.screenshot({ path: testInfo.outputPath("gallery.png") })

    await card.getByRole("button", { name: "Fullscreen", exact: true }).click()

    await expect
      .poll(() =>
        frame.evaluate((element) => {
          if (element.ownerDocument.fullscreenElement !== element) return false

          const viewport = element.ownerDocument.documentElement
          const { x, y, width, height } = element.getBoundingClientRect()

          return (
            Math.abs(x) <= 1 &&
            Math.abs(y) <= 1 &&
            Math.abs(width - viewport.clientWidth) <= 1 &&
            Math.abs(height - viewport.clientHeight) <= 1
          )
        }),
      )
      .toBe(true)
    await expectCentered(profile)
    await page.screenshot({ path: testInfo.outputPath("fullscreen.png") })
  })

  test(`${provider} centers a standalone workspace section`, async ({
    page,
  }, testInfo) => {
    await page.goto(`/blocks/account-01${query}`)
    await expect(page).toHaveURL(`/blocks/account-01${query}`)

    const preview = page.getByRole("main", { name: "account-01 preview" })
    await expect(preview).toHaveAttribute("data-provider", provider, {
      timeout: hydrationTimeout,
    })
    await expectCentered(preview.locator('[data-slot="card"]'))
    await page.screenshot({ path: testInfo.outputPath("standalone.png") })
  })

  test(`${provider} keeps a tall preview reachable on a short mobile viewport`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 360, height: 300 })
    await page.goto(`/blocks/project-01${query}`)

    const preview = page.getByRole("main", { name: "project-01 preview" })
    await expect(preview).toHaveAttribute("data-provider", provider, {
      timeout: hydrationTimeout,
    })
    const directory = preview.getByRole("region", { name: "Project directory" })

    const heading = directory.getByRole("heading", {
      name: "Project directory",
    })

    const lastProject = directory.getByRole("listitem").last()

    await expect(heading).toBeInViewport({ ratio: 1 })
    await expect(directory.getByRole("listitem")).toHaveCount(4)
    await expect(lastProject).not.toBeInViewport()

    await expect
      .poll(() =>
        directory.evaluate((element) => {
          const viewport = element.ownerDocument.documentElement

          return viewport.scrollWidth - viewport.clientWidth
        }),
      )
      .toBeLessThanOrEqual(1)

    await lastProject.scrollIntoViewIfNeeded()
    await expect(lastProject).toBeInViewport({ ratio: 1 })
    await page.screenshot({ path: testInfo.outputPath("mobile-overflow.png") })
  })
}
