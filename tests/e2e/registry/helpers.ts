import type { Page } from "@playwright/test"

import { expect } from "@playwright/test"

export async function openPreview(page: Page, slug: string) {
  const response = await page.goto(`/components/${slug}`)

  const ready = page.getByRole("button", {
    name: slug.startsWith("ark-ui/")
      ? "Search documentation"
      : /^Copy .* usage$/,
  })

  await expect(ready.first()).toBeEnabled()

  return response
}
