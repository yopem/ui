import { registrySchema } from "@registry/schema"
import { z } from "zod"

import type { SvelteCatalogItem } from "./svelte-catalog"

import { svelteCatalog } from "./svelte-catalog"

const docsSchema = z.object({
  exports: z
    .array(
      z.object({
        name: z.string().regex(/^[A-Za-z][A-Za-z0-9]*$/),
        description: z.string().min(1),
        props: z.array(
          z.object({
            name: z.string().min(1),
            type: z.string().min(1),
            description: z.string().min(1),
          }),
        ),
      }),
    )
    .min(1),
  install: z.array(z.string()).min(1),
  notes: z.array(z.string().min(1)),
})

const registryIndexes = import.meta.glob<unknown>(
  "../../public/r/ark-ui-svelte/registry.json",
  { import: "default" },
)

const docsModules = import.meta.glob<unknown>(
  "../../../../packages/registry/src/providers/ark-ui-svelte/docs/*.json",
  { eager: true, import: "default" },
)

const curatedDocs = import.meta.glob<unknown>(
  "./previews/ark-ui-svelte/*.json",
  {
    eager: true,
    import: "default",
  },
)

const previewSources = import.meta.glob<string>(
  "../../../../packages/registry/src/providers/ark-ui-svelte/previews/*.svelte",
  { eager: true, import: "default", query: "?raw" },
)

const curatedSources = import.meta.glob<string>(
  "./previews/ark-ui-svelte/*.svelte",
  {
    eager: true,
    import: "default",
    query: "?raw",
  },
)

export async function assertSvelteCatalogMatchesRegistry() {
  const loadRegistry =
    registryIndexes["../../public/r/ark-ui-svelte/registry.json"]

  if (!loadRegistry)
    throw new Error("Missing published Ark UI Svelte registry index")

  const { items } = registrySchema.parse(await loadRegistry())

  const entries = items.filter(
    ({ type }) => type === "registry:ui" || type === "registry:hook",
  )

  const catalog = new Map(svelteCatalog.map((item) => [item.name, item.group]))

  if (
    entries.length !== catalog.size ||
    entries.some(({ name, type, categories }) => {
      const group = catalog.get(name)

      return (
        !group ||
        (group === "Hooks") !== (type === "registry:hook") ||
        (group === "Blocks") !== categories.includes("blocks")
      )
    })
  ) {
    throw new Error(
      "Ark UI Svelte docs do not match the published registry inventory",
    )
  }
}

export function getSvelteDocumentation({ name, group }: SvelteCatalogItem) {
  const root = "../../../../packages/registry/src/providers/ark-ui-svelte"

  const docs = docsSchema.parse(
    curatedDocs[`./previews/ark-ui-svelte/${name}.json`] ??
      docsModules[`${root}/docs/${name}.json`],
  )

  const source =
    curatedSources[`./previews/ark-ui-svelte/${name}.svelte`] ??
    previewSources[`${root}/previews/${name}.svelte`]

  const provider = "@registry/providers/ark-ui-svelte"

  const consumerSource = source
    ?.trim()
    .replaceAll(`${provider}/components/`, "./")
    .replaceAll(`${provider}/hooks/`, "../hooks/")
    .replaceAll(`${provider}/theme/`, "../themes/")

  const entryPaths =
    group === "Hooks"
      ? [
          `../hooks/${name}`,
          `../hooks/${name}.ts`,
          `../hooks/${name}.svelte`,
          `../hooks/${name}.svelte.ts`,
        ]
      : group === "Blocks"
        ? [`./blocks/${name}.svelte`]
        : [`./ui/${name}`]

  if (
    !consumerSource ||
    !entryPaths.some(
      (path) =>
        consumerSource.includes(`"${path}"`) ||
        consumerSource.includes(`'${path}'`),
    ) ||
    consumerSource.includes("@registry/")
  ) {
    throw new Error(`Invalid native Svelte preview source: ${name}`)
  }

  if (
    !docs.install.includes(name) ||
    docs.install.some(
      (dependency) => !svelteCatalog.some((item) => item.name === dependency),
    )
  ) {
    throw new Error(`Invalid native Svelte install list: ${name}`)
  }

  return { ...docs, source: consumerSource }
}
