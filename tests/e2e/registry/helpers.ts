import type { Page } from "@playwright/test"

import { expect } from "@playwright/test"
import { readdir } from "node:fs/promises"
import { resolve } from "node:path"

export async function getBasePreviewSlugs() {
  const previews = resolve(
    import.meta.dirname,
    "../../../apps/docs/src/catalog/previews",
  )

  const entries = await Promise.all([
    readdir(previews),
    readdir(resolve(previews, "base-ui")),
    readdir(resolve(previews, "provider-shared")),
  ])

  return entries
    .flat()
    .filter(
      (file) =>
        file.endsWith(".tsx") &&
        !/^(?:footer|header|login|sidebar|signup)-\d+\.tsx$/.test(file),
    )
    .map((file) => file.slice(0, -4))
    .toSorted()
}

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
