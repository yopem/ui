import { registryItemSchema, registrySchema } from "@registry/schema"
import { expect, test } from "bun:test"
import { readFile } from "node:fs/promises"
import { resolve } from "node:path"

const root = resolve(import.meta.dirname, "../../apps/docs/public/r")

async function inventory(path: string) {
  return registrySchema.parse(
    JSON.parse(await readFile(resolve(root, path), "utf8")),
  )
}

async function resource(path: string) {
  return registryItemSchema.parse(
    JSON.parse(await readFile(resolve(root, path), "utf8")),
  )
}

test("Ark registry publishes every item without Base UI dependencies", async () => {
  const base = await inventory("registry.json")
  const ark = await inventory("ark-ui/registry.json")
  expect(ark.items.map(({ name }) => name).sort()).toEqual(
    base.items.map(({ name }) => name).sort(),
  )

  for (const { name } of ark.items) {
    const item = await resource(`ark-ui/${name}.json`)

    const pinned = await resource(`${ark.version}/ark-ui/${name}.json`)

    expect(pinned.files.map(({ integrity }) => integrity)).toEqual(
      item.files.map(({ integrity }) => integrity),
    )
    expect(
      item.dependencies.some((dependency) =>
        dependency.startsWith("@base-ui/react"),
      ),
    ).toBe(false)

    for (const file of item.files)
      expect(file.content).not.toContain("@base-ui/react")
  }
})

test("a fresh alert dialog install includes its button and icons", async () => {
  for (const prefix of ["", "ark-ui/"]) {
    const dialog = await resource(`${prefix}alert-dialog.json`)
    expect(dialog.registryDependencies).toContain("button")
    expect(
      dialog.dependencies.some((name) => name.startsWith("lucide-react@")),
    ).toBe(true)
  }
})

test("Ark references include the native composition and ref props", async () => {
  for (const [item, part] of [
    ["accordion", "AccordionTrigger"],
    ["tabs", "TabsList"],
    ["avatar", "Avatar"],
  ]) {
    const reference: unknown = JSON.parse(
      await readFile(resolve(root, `ark-ui/docs/${item}.json`), "utf8"),
    )

    expect(reference).toHaveProperty(
      "parts",
      expect.arrayContaining([
        expect.objectContaining({
          name: part,
          props: expect.arrayContaining([
            expect.objectContaining({ name: "asChild" }),
            expect.objectContaining({ name: "ref" }),
          ]),
        }),
      ]),
    )
  }
})
