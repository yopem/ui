import type { Page } from "@playwright/test"

import { expect, test } from "@playwright/test"

async function openPreview(page: Page, name: string, provider: string) {
  const query = provider === "ark-ui" ? "?provider=ark-ui" : ""

  const response = await page.goto(`/blocks/${name}${query}`, {
    waitUntil: "networkidle",
  })

  expect(response?.status()).toBe(200)

  return page.getByRole("main", { name: `${name} preview` })
}

for (const provider of ["base-ui", "ark-ui"]) {
  test(`${provider} security ends only the selected session`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "security-01", provider)

    const safari = preview.getByRole("button", {
      name: "End session on Safari on iPhone",
    })

    const firefox = preview.getByRole("button", {
      name: "End session on Firefox on Windows",
    })

    await expect(safari).toBeEnabled()
    await safari.click()
    await expect(
      preview.getByRole("button", {
        name: "Ended session on Safari on iPhone",
      }),
    ).toBeDisabled()
    await expect(firefox).toBeEnabled()
    await expect(preview.getByRole("status")).toContainText("Safari on iPhone")
  })

  test(`${provider} billing selects a plan for the chosen period`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "billing-01", provider)
    const monthly = preview.getByRole("button", { name: "Monthly" })
    const yearly = preview.getByRole("button", { name: "Yearly" })
    const studio = preview.getByRole("button", { name: "Select Studio" })
    const agency = preview.getByRole("button", { name: "Select Agency" })

    await expect(monthly).toHaveAttribute("aria-pressed", "true")
    await yearly.click()
    await expect(yearly).toHaveAttribute("aria-pressed", "true")
    await expect(preview.getByText(/^\$120\b/)).toBeVisible()
    await studio.click()
    await expect(studio).toHaveAttribute("aria-pressed", "true")
    await agency.click()
    await expect(agency).toHaveAttribute("aria-pressed", "true")
    await expect(studio).toHaveAttribute("aria-pressed", "false")
    await monthly.click()
    await expect(agency).toHaveAttribute("aria-pressed", "false")
  })

  test(`${provider} team previews an invitation for a valid email`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "team-01", provider)
    const address = preview.getByRole("textbox", { name: "Teammate email" })
    const submit = preview.getByRole("button", { name: "Preview invitation" })
    const status = preview.getByRole("status")
    const email = "teammate@example.com"

    if (provider === "ark-ui")
      await expect(address).toHaveAttribute("data-scope", "field")

    await address.fill("invalid-email")
    await submit.click()
    await expect(address).toBeFocused()
    await expect(status).toBeEmpty()
    await address.fill(email)
    await address.press("Enter")
    await expect(status).toContainText(email)
    await address.clear()
    await expect(status).toBeEmpty()
  })

  test(`${provider} member search narrows and restores the roster`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "member-01", provider)
    const search = preview.getByRole("searchbox", { name: "Search members" })
    const engineering = preview.getByText("Noah Williams", { exact: true })
    const design = preview.getByText("Maya Singh", { exact: true })

    await expect(design).toBeVisible()
    await search.fill("  ENGINEERING  ")
    await expect(engineering).toBeVisible()
    await expect(design).toHaveCount(0)
    await search.fill("unlisted department")
    await expect(preview.getByRole("listitem")).toHaveCount(0)
    await search.clear()
    await expect(design).toBeVisible()
    await expect(search).toBeFocused()
  })

  test(`${provider} customer health filter narrows the account list`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "customer-03", provider)
    const attention = preview.getByRole("button", { name: "Needs attention" })
    const all = preview.getByRole("button", { name: "All accounts" })
    const accounts = preview.getByRole("listitem")
    const healthy = preview.getByText("Bloom Studio", { exact: true })

    await expect(healthy).toBeVisible()
    await attention.press("Space")
    await expect(attention).toHaveAttribute("aria-pressed", "true")
    await expect(accounts).toHaveCount(1)
    await expect(
      accounts.getByText("Harbor Works", { exact: true }),
    ).toBeVisible()
    await all.click()
    await expect(attention).toHaveAttribute("aria-pressed", "false")
    await expect(healthy).toBeVisible()
  })

  test(`${provider} project brief opens and closes from the keyboard`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "project-05", provider)

    const project = preview
      .locator("summary")
      .filter({ hasText: /^Station wayfinding$/ })

    const open = preview.locator("details[open]")

    await expect(open).toHaveCount(0)
    await project.press("Enter")
    await expect(open).toHaveCount(1)
    await expect(open.locator("summary")).toHaveText("Station wayfinding")
    await expect(project).toBeFocused()
    await project.press("Space")
    await expect(open).toHaveCount(0)
    await expect(project).toBeFocused()
  })

  test(`${provider} file inventory filters and removes selected local files`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "file-04", provider)
    const table = preview.getByRole("table", { name: "Local file inventory" })
    const notes = table.getByRole("cell", { name: "notes.txt", exact: true })
    const plan = table.getByRole("cell", { name: "plan.txt", exact: true })
    const filter = preview.getByRole("searchbox", { name: "Filter file names" })

    await expect(table).toBeHidden()
    const chooserPromise = page.waitForEvent("filechooser")
    await preview.getByRole("button", { name: "Browse files" }).click()
    const chooser = await chooserPromise
    await chooser.setFiles([
      {
        name: "notes.txt",
        mimeType: "text/plain",
        buffer: Buffer.from("Notes"),
      },
      { name: "plan.txt", mimeType: "text/plain", buffer: Buffer.from("Plan") },
    ])
    await expect(notes).toBeVisible()
    await expect(plan).toBeVisible()
    await filter.fill("PLAN")
    await expect(notes).toHaveCount(0)
    await expect(plan).toBeVisible()
    await preview.getByRole("button", { name: "Remove plan.txt" }).click()
    await expect(table).toBeHidden()
    await filter.clear()
    await expect(notes).toBeVisible()
    await expect(plan).toHaveCount(0)
  })

  test(`${provider} integration preferences toggle independently`, async ({
    page,
  }) => {
    const preview = await openPreview(page, "integration-02", provider)
    const failed = preview.getByRole("switch", { name: "Failed runs" })
    const recovered = preview.getByRole("switch", { name: "Recovered runs" })
    const weekly = preview.getByRole("switch", { name: "Weekly summary" })

    await expect(failed).toBeChecked()
    await expect(recovered).not.toBeChecked()
    await recovered.press("Space")
    await expect(recovered).toBeChecked()
    await expect(failed).toBeChecked()
    await failed.press("Space")
    await expect(failed).not.toBeChecked()
    await expect(recovered).toBeChecked()
    await expect(weekly).not.toBeChecked()
  })
}
