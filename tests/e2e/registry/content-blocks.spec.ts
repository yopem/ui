import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

for (const family of [
  "pricing",
  "profile",
  "onboarding",
  "feed",
  "blog-post",
  "dashboard",
  "account",
  "notification",
  "security",
  "billing",
  "team",
  "member",
  "customer",
  "project",
  "file",
  "integration",
]) {
  for (const provider of ["base-ui", "ark-ui"]) {
    test(`${provider} ${family} blocks render without overflow @a11y`, async ({
      page,
    }) => {
      test.setTimeout(120_000)

      for (let index = 1; index <= 5; index++) {
        const slug = `${family}-${String(index).padStart(2, "0")}`
        const query = provider === "ark-ui" ? "?provider=ark-ui" : ""
        await test.step(slug, async () => {
          const response = await page.goto(`/blocks/${slug}${query}`)
          expect(response?.status()).toBe(200)
          await expect(page.getByRole("heading").first()).toBeVisible()
          expect(
            await page.evaluate(
              () =>
                document.documentElement.scrollWidth <=
                document.documentElement.clientWidth,
            ),
          ).toBe(true)
          expect((await new AxeBuilder({ page }).analyze()).violations).toEqual(
            [],
          )
        })
      }
    })
  }
}
