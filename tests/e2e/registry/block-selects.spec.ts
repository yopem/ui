import type { Page } from "@playwright/test"

import { expect, test } from "@playwright/test"

async function openPreview(page: Page, slug: string, query: string) {
  const response = await page.goto(`/blocks/${slug}${query}`, {
    waitUntil: "networkidle",
  })

  expect(response?.status()).toBe(200)

  return page.getByRole("main", { name: `${slug} preview` })
}

const filters = [
  {
    slug: "integration-01",
    label: "Integration category",
    choice: "Planning",
    reset: "All categories",
    included: "Task board",
    excluded: "Team chat",
  },
  {
    slug: "integration-04",
    label: "Run outcome",
    choice: "Needs attention",
    reset: "All outcomes",
    included: "Task creation",
    excluded: "Release notice",
  },
]

const sidebarPickers = [
  ["sidebar-01", "Version", "1.0.1", "1.1.0-alpha"],
  ["sidebar-02", "Version", "1.0.1", "1.1.0-alpha"],
  ["sidebar-07", "Workspace", "Acme Inc", "Acme Corp."],
  ["sidebar-10", "Workspace", "Acme Inc", "Acme Corp."],
  ["sidebar-15", "Workspace", "Acme Inc", "Acme Corp."],
]

for (const provider of ["base-ui", "ark-ui"]) {
  const query = provider === "ark-ui" ? "?provider=ark-ui" : ""

  for (const { slug, label, choice, reset, included, excluded } of filters) {
    test(`${provider} ${slug} filters and restores results with Select`, async ({
      page,
    }) => {
      const preview = await openPreview(page, slug, query)

      const trigger = preview.getByRole("combobox", {
        name: label,
        exact: true,
      })

      const listbox = page.getByRole("listbox")
      const matching = preview.getByText(included, { exact: true })
      const other = preview.getByText(excluded, { exact: true })

      await expect(matching).toBeVisible()
      await expect(other).toBeVisible()
      await trigger.click()
      await listbox.getByRole("option", { name: choice, exact: true }).click()
      await expect(listbox).toBeHidden()
      await expect(matching).toBeVisible()
      await expect(other).toHaveCount(0)

      await trigger.click()
      await listbox.getByRole("option", { name: reset, exact: true }).click()
      await expect(matching).toBeVisible()
      await expect(other).toBeVisible()
    })
  }

  test(`${provider} integration-03 updates the route draft from both selects`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "integration-03", query)
    const listbox = page.getByRole("listbox")
    const draft = preview.locator("pre")

    await preview.getByRole("combobox", { name: "Source event" }).click()
    await listbox.getByRole("option", { name: "Release published" }).click()
    await expect(draft).toHaveText(
      JSON.stringify(
        { trigger: "release.published", destination: "task-board" },
        null,
        2,
      ),
    )

    await preview.getByRole("combobox", { name: "Destination" }).click()
    await listbox.getByRole("option", { name: "Team channel" }).click()
    await expect(draft).toHaveText(
      JSON.stringify(
        { trigger: "release.published", destination: "team-channel" },
        null,
        2,
      ),
    )
  })

  for (const [slug, label, initial, choice] of sidebarPickers) {
    test(`${provider} ${slug} Select changes the ${label.toLowerCase()} in the sidebar`, async ({
      page,
    }) => {
      const preview = await openPreview(page, slug, query)

      if (slug === "sidebar-10" && provider === "base-ui") {
        const actions = page.getByRole("dialog")
        await expect(actions).toBeVisible()
        await page.keyboard.press("Escape")
        await expect(actions).toBeHidden()
      }

      const mobile = (page.viewportSize()?.width ?? 0) < 800
      const panel = mobile ? page.getByRole("dialog") : preview

      if (mobile)
        await preview.getByRole("button", { name: /toggle sidebar/i }).click()

      const picker = panel.getByRole("combobox", { name: label, exact: true })
      const listbox = page.getByRole("listbox")
      await expect(picker).toContainText(initial)

      if (mobile) {
        await picker.press("Space")
        await expect(listbox).toBeVisible()
        await page.keyboard.press("Escape")
        await expect(listbox).toBeHidden()
        await expect(panel).toBeVisible()
        await expect(picker).toBeFocused()
        await expect(picker).toContainText(initial)
      }

      await picker.click()
      await listbox.getByRole("option", { name: choice, exact: true }).click()
      await expect(listbox).toBeHidden()
      await expect(picker).toContainText(choice)

      if (mobile) {
        await expect(panel).toBeVisible()
        await page.keyboard.press("Escape")
        await expect(panel).toBeHidden()
      }
    })
  }
}
