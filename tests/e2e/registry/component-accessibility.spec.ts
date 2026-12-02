import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { accessibilityLimit, fullAccessibility } from "@tests/env"

import { getBasePreviewSlugs } from "./helpers"

test.skip(
  !fullAccessibility,
  "Set FULL_A11Y=1 to run the full component accessibility matrix",
)

const previews = (await getBasePreviewSlugs()).slice(0, accessibilityLimit)

for (const provider of ["base-ui", "ark-ui"]) {
  for (const theme of ["light", "dark"] as const) {
    for (const slug of previews) {
      test(`@a11y @full-a11y ${provider} ${slug} preview has no ${theme} theme violations`, async ({
        page,
      }) => {
        await page.addInitScript(
          (value) => localStorage.setItem("yopem-ui-theme", value),
          theme,
        )
        await page.goto(
          provider === "ark-ui"
            ? `/components/ark-ui/${slug}`
            : `/components/${slug}`,
          { waitUntil: "domcontentloaded" },
        )
        await expect(
          page.getByRole("button", {
            name: "Search documentation",
            exact: true,
          }),
        ).toBeEnabled()
        const preview = page.locator('[aria-label$="live preview"]')
        await expect(preview.first()).toBeVisible()

        for (const panel of await preview.all()) {
          await expect(panel).toBeVisible()
          await expect(
            panel.locator('[data-slot="flex"]').first().locator(":scope > *"),
          ).not.toHaveCount(0)
        }

        await page.waitForFunction(() => document.fonts.status === "loaded")

        const result = await new AxeBuilder({ page })
          .include('[aria-label$="live preview"]')
          .disableRules(["heading-order"])
          .analyze()

        expect(
          result.violations.map(({ help, id, nodes }) => ({
            help,
            id,
            targets: nodes.flatMap((node) => node.target),
          })),
        ).toEqual([])
      })
    }
  }
}
