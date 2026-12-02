import { z } from "zod"

export const svelteCatalogPath = "/components/ark-ui-svelte"

export const svelteRegistryPath = "/r/ark-ui-svelte"

export const svelteGroups = [
  "Components",
  "Layout",
  "Typography",
  "Hooks",
  "Blocks",
] as const

const slug = z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/)

const publishedIndex = z.object({ schemaVersion: z.literal(1) })

const indexSchema = z
  .object({
    items: z
      .array(
        z.object({
          name: slug,
          title: z.string().min(1),
          description: z.string().min(1),
          group: z.enum(svelteGroups),
        }),
      )
      .min(1),
  })
  .refine(
    ({ items }) => new Set(items.map(({ name }) => name)).size === items.length,
  )

const indexes = Object.values(
  import.meta.glob<unknown>(
    "../../../../packages/registry/src/providers/ark-ui-svelte/docs-index.generated.json",
    { eager: true, import: "default" },
  ),
)

const index = indexes[0]

export const svelteCatalog = (
  publishedIndex.safeParse(index).success ? indexSchema.parse(index).items : []
).sort((a, b) => a.title.localeCompare(b.title, "en"))

export const svelteSetup = [
  {
    name: "sveltekit",
    title: "SvelteKit",
    description:
      "Set up native Ark UI Svelte components in a SvelteKit project.",
    url: "/docs/ark-ui-svelte/sveltekit",
    prerequisite:
      "Use an existing SvelteKit project with Svelte 5, TypeScript, and a Svelte config with a default export.",
  },
  {
    name: "astro",
    title: "Astro with Svelte",
    description:
      "Set up native Ark UI Svelte components in Astro with the Svelte integration.",
    url: "/docs/ark-ui-svelte/astro",
    prerequisite:
      "Use an existing Astro project with Svelte 5 and TypeScript. Use a layout in src/layouts/Layout.astro or src/layouts/layout.astro.",
  },
] as const

export const svelteSetupPages = svelteCatalog.length ? svelteSetup : []

export const svelteInit =
  "bunx --bun @yopem-ui/cli init --provider ark-ui-svelte"

export const svelteInstall = "bunx --bun @yopem-ui/cli add"

export type SvelteCatalogItem = (typeof svelteCatalog)[number]

export type SvelteSetupPage = (typeof svelteSetup)[number]

export function svelteSetupCommand(guide: SvelteSetupPage) {
  return `${svelteInit} --framework ${guide.name}`
}
