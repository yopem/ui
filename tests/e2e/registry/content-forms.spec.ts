import type { Page } from "@playwright/test"

import { expect, test } from "@playwright/test"

interface Submission {
  prevented: boolean
  fields: Record<string, FormDataEntryValue>
}

declare global {
  interface Window {
    recordContentFormSubmission: (submission: Submission) => Promise<void>
  }
}

async function openFormPreview(page: Page, path: string) {
  // The static preview can expose controls before its client code loads.
  await page.goto(path, { waitUntil: "networkidle" })
}

async function observeSubmissions(page: Page) {
  const submissions: Submission[] = []

  await page.exposeFunction(
    "recordContentFormSubmission",
    (submission: Submission) => {
      submissions.push(submission)
    },
  )
  await page.evaluate(() => {
    window.addEventListener("submit", (event) => {
      if (!(event.target instanceof HTMLFormElement)) return

      void window.recordContentFormSubmission({
        prevented: event.defaultPrevented,
        fields: Object.fromEntries(new FormData(event.target)),
      })
    })
  })

  return submissions
}

for (const provider of ["base-ui", "ark-ui"]) {
  const query = provider === "ark-ui" ? "?provider=ark-ui" : ""

  test(`${provider} account-03 submits language and time zone`, async ({
    page,
  }) => {
    await openFormPreview(page, `/blocks/account-03${query}`)
    const submissions = await observeSubmissions(page)

    const language = page.getByRole("combobox", {
      name: "Language",
      exact: true,
    })

    const timeZone = page.getByRole("combobox", {
      name: "Time zone",
      exact: true,
    })

    const listbox = page.getByRole("listbox")
    const status = page.getByRole("status")

    await expect(language).toContainText("English")
    await language.press("Space")
    await expect(listbox).toBeVisible()
    await page.keyboard.press("End")
    await page.keyboard.press("Enter")
    await expect(listbox).toBeHidden()
    await expect(language).toBeFocused()
    await expect(language).toContainText("French")

    await timeZone.click()
    await listbox.getByRole("option", { name: "Paris", exact: true }).click()
    await page.getByRole("button", { name: "Save preview" }).click()
    await expect
      .poll(() => submissions)
      .toEqual([
        {
          prevented: true,
          fields: { language: "fr", "time-zone": "Europe/Paris" },
        },
      ])
    await expect(status).not.toBeEmpty()

    await language.click()
    await listbox.getByRole("option", { name: "Spanish", exact: true }).click()
    await expect(status).toBeEmpty()

    await page.getByRole("button", { name: "Save preview" }).click()
    await expect(status).not.toBeEmpty()
    await timeZone.click()
    await listbox.getByRole("option", { name: "UTC", exact: true }).click()
    await expect(status).toBeEmpty()
  })

  test(`${provider} account-04 submits availability with its status message`, async ({
    page,
  }) => {
    await openFormPreview(page, `/blocks/account-04${query}`)
    const submissions = await observeSubmissions(page)

    const availability = page.getByRole("combobox", {
      name: "Availability status",
    })

    const status = page.getByRole("status")

    await expect(availability).toContainText("Available")
    await availability.click()
    await page
      .getByRole("listbox")
      .getByRole("option", { name: "Focus time", exact: true })
      .click()
    await page
      .getByRole("textbox", { name: "Status message" })
      .fill("Back at noon")
    await page.getByRole("button", { name: "Save preview" }).click()
    await expect
      .poll(() => submissions)
      .toEqual([
        {
          prevented: true,
          fields: { availability: "focus", message: "Back at noon" },
        },
      ])
    await expect(status).not.toBeEmpty()

    await availability.click()
    await page
      .getByRole("listbox")
      .getByRole("option", { name: "Away", exact: true })
      .click()
    await expect(status).toBeEmpty()

    await page.getByRole("button", { name: "Save preview" }).click()
    await expect(status).not.toBeEmpty()
    await page
      .getByRole("textbox", { name: "Status message" })
      .fill("Back at one")
    await expect(status).toBeEmpty()
  })

  test(`${provider} profile form submits edited details`, async ({ page }) => {
    await openFormPreview(page, `/blocks/profile-02${query}`)
    const submissions = await observeSubmissions(page)
    const name = page.getByRole("textbox", { name: "Full name" })
    await expect(name).not.toHaveValue("")
    await name.fill("Jamie Chen")
    await page.getByRole("textbox", { name: "Email" }).fill("jamie@example.com")
    await page.getByRole("textbox", { name: "Bio" }).fill("Designs tools.")
    await page.getByRole("button", { name: "Save changes" }).click()

    await expect
      .poll(() => submissions)
      .toEqual([
        {
          prevented: true,
          fields: {
            name: "Jamie Chen",
            email: "jamie@example.com",
            bio: "Designs tools.",
          },
        },
      ])
  })

  test(`${provider} setup checklist adds and removes completed tasks`, async ({
    page,
  }) => {
    await openFormPreview(page, `/blocks/onboarding-02${query}`)

    const workspace = page.getByRole("checkbox", {
      name: "Name your workspace",
    })

    const role = page.getByRole("checkbox", { name: "Set your role" })
    const progress = page.getByRole("status")

    const workspaceControl =
      provider === "ark-ui"
        ? page.locator('label[data-slot="checkbox"]').filter({ has: workspace })
        : workspace

    await expect(workspace).not.toBeChecked()
    await workspaceControl.click()
    await expect(workspace).toBeChecked()
    await expect(progress).toContainText("1 of 3")
    await role.press("Space")
    await expect(role).toBeChecked()
    await expect(progress).toContainText("2 of 3")
    await workspaceControl.click()
    await expect(workspace).not.toBeChecked()
    await expect(role).toBeChecked()
    await expect(progress).toContainText("1 of 3")
  })

  test(`${provider} workspace form submits name with no website`, async ({
    page,
  }) => {
    await openFormPreview(page, `/blocks/onboarding-03${query}`)
    const submissions = await observeSubmissions(page)
    await page.getByRole("textbox", { name: "Workspace name" }).fill("Studio")
    await page.getByRole("textbox", { name: "Website (optional)" }).clear()
    await page.getByRole("button", { name: "Continue" }).click()

    await expect
      .poll(() => submissions)
      .toEqual([
        { prevented: true, fields: { workspaceName: "Studio", website: "" } },
      ])
  })

  test(`${provider} role form submits keyboard selection`, async ({ page }) => {
    await openFormPreview(page, `/blocks/onboarding-04${query}`)
    const submissions = await observeSubmissions(page)

    const group =
      provider === "ark-ui"
        ? page
            .getByRole("radiogroup")
            .and(page.locator('[data-scope="radio-group"]'))
        : page.getByRole("radiogroup")

    const member = group.getByRole("radio", { name: "Member" })
    const guest = group.getByRole("radio", { name: "Guest" })

    await expect(member).toBeChecked()
    await member.press("ArrowDown")
    await expect(guest).toBeFocused()
    await expect(guest).toBeChecked()
    await page.getByRole("button", { name: "Continue" }).click()

    await expect
      .poll(() => submissions)
      .toEqual([{ prevented: true, fields: { role: "guest" } }])
  })

  test(`${provider} invitation form submits the entered email`, async ({
    page,
  }) => {
    await openFormPreview(page, `/blocks/onboarding-05${query}`)
    const submissions = await observeSubmissions(page)
    await page
      .getByRole("textbox", { name: "Teammate’s email" })
      .fill("teammate@example.com")
    await page.getByRole("button", { name: "Send invitation" }).click()

    await expect
      .poll(() => submissions)
      .toEqual([{ prevented: true, fields: { email: "teammate@example.com" } }])
  })
}
