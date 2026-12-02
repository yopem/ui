import { arkSource } from "@docs/ark-preview"
import { blockItems } from "@registry/items/blocks"
import { rewriteImports } from "@registry/source-files"
import { expect, test } from "bun:test"
import { basename, relative, resolve, sep } from "node:path"

const root = resolve(import.meta.dirname, "../..")

const catalog = resolve(root, "apps/docs/src/catalog")

const registry = resolve(root, "packages/registry/src")

const cases = [
  ["codeblock", "codeblock", ["button"]],
  ["file-upload", "file-upload", ["button"]],
  ["input", "input-group", ["input", "textarea"]],
  ["input-group", "input-group", ["input", "textarea"]],
] as const

for (const provider of ["ark-ui", "base-ui"] as const) {
  for (const [preview, shared, dependencies] of cases) {
    test(`${provider} ${preview} preview resolves its own UI dependencies`, async () => {
      const entry = resolve(
        catalog,
        "previews",
        preview === "input" ? "provider-shared" : provider,
        `${preview}.tsx`,
      )

      const canonical = await Bun.file(entry).text()

      const source =
        preview === "input" && provider === "ark-ui"
          ? arkSource(entry, canonical)
          : canonical

      const { metafile } = await Bun.build({
        entrypoints: [entry],
        metafile: true,
        packages: "external",
        plugins: [
          {
            name: "preview-source",
            setup(builder) {
              builder.onLoad({ filter: /[\\/]previews[\\/]/ }, ({ path }) => {
                if (path === entry) return { contents: source, loader: "tsx" }
              })
            },
          },
        ],
      })

      const sharedImport = metafile?.inputs[
        relative(process.cwd(), entry)
      ]?.imports.find(({ path }) => basename(path) === `${shared}.tsx`)

      expect(sharedImport).toBeDefined()

      if (!sharedImport) throw new Error(`Missing ${shared} preview import`)

      const imports = metafile?.inputs[sharedImport.path]?.imports ?? []

      for (const dependency of dependencies) {
        const expected = resolve(
          registry,
          "providers",
          provider,
          "components/ui",
          `${dependency}.tsx`,
        )

        expect(
          imports
            .filter(({ path }) => basename(path) === `${dependency}.tsx`)
            .map(({ path }) => resolve(path)),
        ).toEqual([expected])
      }

      const example = rewriteImports(source)
      expect(example).toContain(`from "@/components/ui/${shared}"`)
      expect(example).not.toContain("@registry/")
    })
  }
}

for (const { name } of blockItems.filter(({ name }) =>
  /^(account|billing|blog-post|customer|feed|file|integration|member|notification|onboarding|pricing|profile|project|security|team)-/.test(
    name,
  ),
)) {
  test(`Ark ${name} preview keeps its provider boundary`, async () => {
    const shared = name.startsWith("pricing-")

    const entry = shared
      ? resolve(catalog, "previews", `${name}.tsx`)
      : resolve(registry, "ark-preview-generated", `${name}.tsx`)

    const { metafile, success } = await Bun.build({
      entrypoints: [entry],
      metafile: true,
      packages: "external",
    })

    expect(success).toBe(true)
    expect(metafile).toBeDefined()

    const providerSources = Object.keys(metafile?.inputs ?? {}).map((path) =>
      relative(resolve(registry, "providers"), resolve(path)),
    )

    expect(
      providerSources.some((path) => path.startsWith(`base-ui${sep}`)),
    ).toBe(false)
    expect(
      providerSources.some((path) => path.startsWith(`ark-ui${sep}`)),
    ).toBe(!shared)
  })
}
