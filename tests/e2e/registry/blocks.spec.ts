import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { openPreview } from "./helpers"

for (const prefix of ["", "ark-ui/"]) {
  for (const [group, count] of [
    ["login", 5],
    ["signup", 5],
    ["sidebar", 16],
  ] as const) {
    for (let number = 1; number <= count; number++) {
      const slug = `${prefix}${group}-${String(number).padStart(2, "0")}`
      test(`${slug} provides an accessible block @a11y`, async ({ page }) => {
        await openPreview(page, slug)
        const preview = page.getByLabel(/live preview$/).first()

        if (group === "sidebar") {
          if (number === 13) {
            await preview.getByRole("button", { name: "Open settings" }).click()
            await expect(page.getByRole("dialog")).toBeVisible()
            await page.keyboard.press("Escape")
            await expect(
              preview.getByRole("button", { name: "Open settings" }),
            ).toBeFocused()
          } else {
            await expect(preview.getByRole("heading").first()).toBeVisible()
            await preview
              .getByRole("button", { name: /toggle sidebar/i })
              .first()
              .click()
          }
        } else {
          const email = preview.getByLabel("Email", { exact: true })
          await email.fill("reader@example.com")
          await expect(email).toHaveValue("reader@example.com")
          await expect(preview.locator('input[type="password"]')).toHaveCount(
            number === 5 ? 0 : group === "signup" ? 2 : 1,
          )
        }

        expect(
          (
            await new AxeBuilder({ page })
              .include('[aria-label$="live preview"]')
              .analyze()
          ).violations,
        ).toEqual([])
      })
    }
  }
}
