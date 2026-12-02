import { registryItemSchema } from "@registry/schema"
import { expect, test } from "bun:test"
import { resolve } from "node:path"

for (const provider of ["base-ui", "ark-ui"]) {
  const prefix = provider === "ark-ui" ? "ark-ui/" : ""

  test(`published ${provider} block selects include their helper and dependencies`, async () => {
    for (const name of [
      "account-03",
      "account-04",
      "integration-01",
      "integration-03",
      "integration-04",
      "sidebar-01",
      "sidebar-02",
      "sidebar-07",
      "sidebar-10",
      "sidebar-13",
      "sidebar-15",
    ]) {
      const file = Bun.file(
        resolve(
          import.meta.dirname,
          `../../apps/docs/public/r/${prefix}${name}.json`,
        ),
      )

      const item = registryItemSchema.parse(await file.json())

      expect(item.registryDependencies).toContain("select")
      expect(item.registryDependencies).toContain("use-event-callback")
      expect(item.registryDependencies).not.toContain("native-select")
      expect(item.files).toContainEqual(
        expect.objectContaining({
          target: "@/components/blocks/block-select.tsx",
        }),
      )
      expect(item.files).toContainEqual(
        expect.objectContaining({
          target: `@/components/blocks/${name}.tsx`,
          content: expect.stringContaining('from "./block-select"'),
        }),
      )
      expect(
        item.dependencies.some((dependency) =>
          dependency.startsWith("@ark-ui/react@"),
        ),
      ).toBe(provider === "ark-ui")
    }
  })

  for (const [group, count] of [
    ["login", 5],
    ["signup", 5],
    ["sidebar", 16],
    ["pricing", 5],
    ["profile", 5],
    ["onboarding", 5],
    ["feed", 5],
    ["blog-post", 5],
    ["account", 5],
    ["notification", 5],
    ["security", 5],
    ["billing", 5],
    ["team", 5],
    ["member", 5],
    ["customer", 5],
    ["project", 5],
    ["file", 5],
    ["integration", 5],
  ] as const) {
    test(`published ${provider} ${group} blocks provide installable source`, async () => {
      for (let number = 1; number <= count; number++) {
        const name = `${group}-${String(number).padStart(2, "0")}`

        const file = Bun.file(
          resolve(
            import.meta.dirname,
            `../../apps/docs/public/r/${prefix}${name}.json`,
          ),
        )

        const item = registryItemSchema.parse(await file.json())
        expect(item.name).toBe(name)
        expect(
          item.files.some(
            ({ target }) => target === `@/components/blocks/${name}.tsx`,
          ),
        ).toBe(true)

        const hasSocialButtons =
          (group === "login" || group === "signup") && name !== "signup-03"

        expect(
          item.files.some(
            ({ target }) => target === "@/components/icons/social.tsx",
          ),
        ).toBe(hasSocialButtons)
        expect(item.registryDependencies).toContain("base")

        if (group === "login" || group === "signup") {
          expect(item.files).toContainEqual(
            expect.objectContaining({
              target: `@/components/blocks/${number === 5 ? "auth-email" : "auth-form"}.tsx`,
            }),
          )

          if (number >= 4) {
            expect(item.files).toContainEqual(
              expect.objectContaining({
                target: "@/components/blocks/auth-extras.tsx",
              }),
            )
          }
        }

        if (group === "sidebar") {
          for (const [helper, variants] of [
            [
              "sidebar-workspace",
              Array.from({ length: count }, (_, index) => index + 1),
            ],
            ["sidebar-disclosures", [7, 8, 10, 15, 16]],
            ["sidebar-account", [7, 8, 9, 12, 15, 16]],
            ["sidebar-calendars", [12, 15]],
          ] as const) {
            expect(
              item.files.some(
                ({ target }) => target === `@/components/blocks/${helper}.tsx`,
              ),
            ).toBe(variants.some((variant) => variant === number))
          }
        }

        if (group === "feed" || group === "blog-post") {
          expect(item.files).toContainEqual(
            expect.objectContaining({
              target: `@/components/blocks/${group}-shared.tsx`,
            }),
          )
        }

        for (const source of item.files)
          expect(source.content).not.toContain("@registry/")
      }
    })
  }
}
