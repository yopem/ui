import { registryItemSchema } from "@registry/schema"
import { expect, test } from "bun:test"
import { resolve } from "node:path"

for (const provider of ["", "ark-ui/"]) {
  test(`published ${provider || "base-ui"} blocks provide installable source`, async () => {
    for (const [group, count] of [
      ["login", 5],
      ["signup", 5],
      ["sidebar", 16],
    ] as const) {
      for (let number = 1; number <= count; number++) {
        const name = `${group}-${String(number).padStart(2, "0")}`

        const file = Bun.file(
          resolve(
            import.meta.dirname,
            `../../apps/docs/public/r/${provider}${name}.json`,
          ),
        )

        const item = registryItemSchema.parse(await file.json())
        expect(item.name).toBe(name)
        expect(
          item.files.some(
            ({ target }) => target === `@/components/blocks/${name}.tsx`,
          ),
        ).toBe(true)
        const hasSocialButtons = group !== "sidebar" && name !== "signup-03"
        expect(
          item.files.some(
            ({ target }) => target === "@/components/icons/social.tsx",
          ),
        ).toBe(hasSocialButtons)
        expect(item.registryDependencies.length).toBeGreaterThan(0)

        for (const source of item.files)
          expect(source.content).not.toContain("@registry/")
      }
    }
  })
}
