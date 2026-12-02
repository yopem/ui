import { sourceItems } from "@registry/items/index"
import { registryItemSchema, registrySchema } from "@registry/schema"
import { getSourcePath } from "@registry/source-files"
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

test("both provider inventories keep public file paths and resolve canonical sources", async () => {
  const sourceRoot = resolve(import.meta.dirname, "../../packages/registry/src")
  const components = new Bun.Glob("*.tsx")

  const overrides = new Set(
    components.scanSync(resolve(sourceRoot, "providers/ark-ui/components/ui")),
  )

  expect(overrides.has("checkbox.tsx")).toBe(true)
  expect(
    new Set(
      components.scanSync(
        resolve(sourceRoot, "providers/base-ui/components/ui"),
      ),
    ),
  ).toEqual(overrides)
  const base = await inventory("registry.json")
  const ark = await inventory("ark-ui/registry.json")

  for (const item of sourceItems) {
    for (const file of item.files) {
      const paired =
        file.path.startsWith("components/ui/") &&
        overrides.delete(file.path.slice("components/ui/".length))

      for (const [provider, listing] of [
        ["base-ui", base],
        ["ark-ui", ark],
      ] as const) {
        const path = getSourcePath(file, provider)

        const sharedOrOverride =
          provider === "ark-ui" ? (file.arkPath ?? file.path) : file.path

        expect(path).toBe(
          paired ? `providers/${provider}/${file.path}` : sharedOrOverride,
        )
        expect(await Bun.file(resolve(sourceRoot, path)).exists()).toBe(true)
        const published = listing.items.find(({ name }) => name === item.name)
        expect(
          published?.files.some(
            ({ path, target }) => path === file.path && target === file.target,
          ),
        ).toBe(true)
        expect(file.path).not.toContain("providers/")
      }

      if (paired)
        expect(await Bun.file(resolve(sourceRoot, file.path)).exists()).toBe(
          false,
        )
    }
  }

  expect(overrides.size).toBe(0)
})

test("both provider references keep consumer import paths", async () => {
  for (const prefix of ["", "ark-ui/"]) {
    for (const [item, part] of [
      ["checkbox", "Checkbox"],
      ["input-group", "InputGroupInput"],
    ]) {
      const reference: unknown = JSON.parse(
        await readFile(resolve(root, `${prefix}docs/${item}.json`), "utf8"),
      )

      expect(reference).toHaveProperty(
        "parts",
        expect.arrayContaining([
          expect.objectContaining({
            name: part,
            importPath: `@/components/ui/${item}`,
          }),
        ]),
      )
    }
  }
})

test("a fresh sidebar install includes its mobile content", async () => {
  for (const prefix of ["", "ark-ui/"]) {
    const sidebar = await resource(`${prefix}sidebar.json`)
    expect(sidebar.files.map(({ target }) => target)).toContain(
      "@/components/ui/sidebar-mobile.tsx",
    )
    expect(sidebar.registryDependencies).toContain("sheet")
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

    const props: unknown = expect.arrayContaining([
      expect.objectContaining({ name: "asChild" }),
      expect.objectContaining({ name: "ref" }),
    ])

    expect(reference).toHaveProperty(
      "parts",
      expect.arrayContaining([
        expect.objectContaining({
          name: part,
          props,
        }),
      ]),
    )
  }
})
