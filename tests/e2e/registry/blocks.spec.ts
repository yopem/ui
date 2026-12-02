import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { registryItemSchema } from "@registry/schema"

const blockGroups = [
  ["login", 5],
  ["signup", 5],
  ["sidebar", 16],
] as const

for (const provider of ["base-ui", "ark-ui"]) {
  const query = provider === "ark-ui" ? "?provider=ark-ui" : ""

  test(`${provider} auth and sidebar blocks install their event callback hook`, async ({
    request,
  }) => {
    const registryPath = provider === "ark-ui" ? "/r/ark-ui" : "/r"

    const names = blockGroups.flatMap(([group, count]) =>
      Array.from(
        { length: count },
        (_, index) => `${group}-${String(index + 1).padStart(2, "0")}`,
      ),
    )

    await Promise.all(
      names.map(async (name) => {
        const response = await request.get(`${registryPath}/${name}.json`)
        expect(response.status()).toBe(200)
        const item = registryItemSchema.parse(await response.json())
        expect(item.registryDependencies).toContain("use-event-callback")
      }),
    )
  })

  for (const [group, count] of blockGroups) {
    for (let number = 1; number <= count; number++) {
      const slug = `${group}-${String(number).padStart(2, "0")}`
      test(`${provider} ${slug} provides an accessible block @a11y`, async ({
        page,
      }) => {
        test.setTimeout(60_000)

        const response = await page.goto(`/blocks/${slug}${query}`, {
          waitUntil: "domcontentloaded",
        })

        expect(response?.status()).toBe(200)

        const preview = page.getByRole("main", {
          name: `${slug} preview`,
          includeHidden: true,
        })

        await expect(preview).toHaveAttribute("data-provider", provider)

        if (group === "sidebar") {
          if (number === 13) {
            const settings = preview.getByRole("button", {
              name: "Open settings",
            })

            const dialog = page.getByRole("dialog", {
              name: "Settings",
              exact: true,
            })

            if (provider === "base-ui") {
              await expect(dialog).toBeVisible()
              await page.keyboard.press("Escape")
              await expect(dialog).toBeHidden()
            }

            await expect(async () => {
              if (!(await dialog.isVisible())) await settings.click()
              await expect(dialog).toBeVisible({ timeout: 1_000 })
            }).toPass({ timeout: 10_000 })
            await expect(
              dialog.getByRole("region", { name: "Workspace" }),
            ).toBeVisible()

            if ((page.viewportSize()?.width ?? 0) < 800) {
              const section = dialog.getByRole("combobox", {
                name: "Settings section",
              })

              const listbox = page.getByRole("listbox")

              await section.press("Space")
              await expect(listbox).toBeVisible()
              await page.keyboard.press("Escape")
              await expect(listbox).toBeHidden()
              await expect(dialog).toBeVisible()
              await expect(section).toBeFocused()

              await section.click()
              await listbox
                .getByRole("option", { name: "Appearance", exact: true })
                .click()
              await expect(listbox).toBeHidden()
              await expect(section).toContainText("Appearance")
            } else {
              await dialog
                .getByRole("button", { name: "Appearance", exact: true })
                .click()
            }

            await expect(
              dialog.getByRole("heading", { name: "Appearance" }),
            ).toBeVisible()
            expect(
              (
                await new AxeBuilder({ page })
                  .include('[role="dialog"]')
                  .analyze()
              ).violations,
            ).toEqual([])
            await page.keyboard.press("Escape")
            await expect(dialog).toBeHidden()
            await expect(settings).toBeFocused()
          } else {
            const workspace = preview.getByRole("region", { name: "Workspace" })

            const titleArea =
              number === 16
                ? preview.getByRole("region", { name: "Site header" })
                : workspace

            await expect(titleArea.getByRole("heading").first()).toBeVisible()
            await expect
              .poll(async () => (await workspace.boundingBox())?.width ?? 0)
              .toBeGreaterThan(0)
            expect(
              await workspace.evaluate(
                (element) => element.scrollWidth <= element.clientWidth + 1,
              ),
            ).toBe(true)

            const toggle = preview
              .getByRole("button", { name: /toggle sidebar/i })
              .first()

            const mobile = (page.viewportSize()?.width ?? 0) < 800

            if (number === 10 && provider === "base-ui") {
              const actions = page.getByRole("dialog")
              await expect(actions).toBeVisible()
              await page.keyboard.press("Escape")
              await expect(actions).toBeHidden()
            }

            const panel = mobile ? page.getByRole("dialog") : preview

            if (number === 16) {
              await titleArea
                .getByRole("searchbox", { name: "Search navigation" })
                .fill("hIsToRy")
            }

            if (mobile)
              await expect(async () => {
                if (!(await panel.isVisible())) await toggle.click()
                await expect(panel).toBeVisible({ timeout: 1_000 })
              }).toPass({ timeout: 10_000 })

            if (number === 1) {
              const viewport = panel
                .locator('[data-slot="scroll-area-viewport"]')
                .first()

              const content = viewport.locator('[data-slot="sidebar-content"]')
              await expect(content).toHaveCSS("overflow-y", "visible")
              await expect(viewport).toBeVisible()
            }

            if (number === 3 || number === 4) {
              const link = panel.getByRole("link", {
                name: "Project Structure",
                exact: true,
              })

              await link.click()
              await expect(link).toHaveAttribute("data-active", "true")
            } else if (number === 16) {
              await expect(
                panel.getByRole("link", { name: "Starred", exact: true }),
              ).toHaveCount(0)

              const history = panel.getByRole("link", {
                name: "History",
                exact: true,
              })

              await history.click()
              await expect(history).toHaveAttribute("data-active", "true")
            } else if (number === 6) {
              await panel
                .getByRole("button", { name: "Getting Started", exact: true })
                .click()

              const choice = page.getByRole("menuitemradio", {
                name: "Project Structure",
              })

              await choice.click()

              if (await choice.isVisible()) await page.keyboard.press("Escape")
              await expect(choice).toBeHidden()
            } else if (number === 11) {
              for (const [folder, child] of [
                ["src", "routes"],
                ["routes", "api"],
                ["api", "hello.ts"],
              ]) {
                const trigger = panel.getByRole("button", {
                  name: folder,
                  exact: true,
                })

                const entry = panel.getByRole("button", {
                  name: child,
                  exact: true,
                })

                await expect(async () => {
                  if (!(await entry.isVisible())) await trigger.click()
                  await expect(entry).toBeVisible({ timeout: 1_000 })
                }).toPass({ timeout: 10_000 })
              }

              await panel
                .getByRole("button", { name: "hello.ts", exact: true })
                .click()
            } else if (number === 12) {
              const header = panel
                .locator('[data-slot="sidebar-header"]')
                .filter({ has: page.getByRole("grid") })
                .first()

              expect(
                await header.evaluate(
                  (el) => el.scrollWidth <= el.clientWidth + 1,
                ),
              ).toBe(true)

              const personal = panel.getByRole("checkbox", {
                name: "Personal",
                exact: true,
              })

              await expect(personal).toBeChecked()
              await expect(async () => {
                if (await personal.isChecked()) await personal.press("Space")
                await expect(personal).not.toBeChecked({ timeout: 1_000 })
              }).toPass({ timeout: 10_000 })
            }

            if (mobile) {
              await expect(panel).toBeVisible()
              await page.keyboard.press("Escape")
              await expect(panel).toBeHidden()
            } else {
              const projects = preview
                .getByText("Projects", { exact: true })
                .first()

              if (number === 7) await expect(projects).toBeVisible()

              const before = await workspace.boundingBox()
              await toggle.click()

              if (number === 7) await expect(projects).toBeHidden()

              if (number === 7 || number === 9)
                await expect
                  .poll(async () => (await workspace.boundingBox())?.width ?? 0)
                  .toBeGreaterThan(before?.width ?? 0)
            }

            if (number === 3 || number === 4 || number === 16) {
              await expect(
                titleArea.getByRole("heading", {
                  name: number === 16 ? "History" : "Project Structure",
                }),
              ).toBeVisible()
            }
          }
        } else {
          const email = preview.getByLabel("Email", { exact: true })
          await email.fill("reader@example.com")
          await expect(email).toHaveValue("reader@example.com")

          if (
            number === 1 ||
            number === 2 ||
            number === 4 ||
            number === 5 ||
            (group === "login" && number === 3)
          ) {
            const providers =
              number === 2
                ? ["GitHub"]
                : number === 1
                  ? ["Google"]
                  : number === 4
                    ? ["Apple", "Google", "Facebook"]
                    : ["Apple", "Google"]

            for (const provider of providers) {
              const button = preview.getByRole("button", {
                name: `Continue with ${provider}`,
                exact: true,
              })

              await expect(
                button.locator('svg[aria-hidden="true"]'),
              ).toBeVisible()
            }
          }

          if (number === 4) {
            const buttons = preview.getByRole("button", {
              name: /^Continue with /,
            })

            const tops = await buttons.evaluateAll((nodes) =>
              nodes.map((node) => Math.round(node.getBoundingClientRect().top)),
            )

            expect(new Set(tops).size).toBe(1)
            const card = preview.locator('[data-slot="card"]')
            expect(
              await card.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
            ).toBe(true)
          }

          await expect(preview.locator('input[type="password"]')).toHaveCount(
            number === 5 ? 0 : group === "signup" ? 2 : 1,
          )
        }

        expect(
          (
            await new AxeBuilder({ page })
              .include(`main[aria-label="${slug} preview"]`)
              .analyze()
          ).violations,
        ).toEqual([])
      })
    }
  }
}
