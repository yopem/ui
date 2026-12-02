import type { componentDocs } from "@registry/docs"

import { getSourcePath, rewriteImports } from "@registry/source-files"
import { z } from "zod"

import type { ComponentProvider } from "./provider"

import { getDocumentationItems, getRequiredItems } from "./docs-data"
import { messageExampleDetails } from "./message-example-details"
import { recordToolbarExample } from "./toolbar-example-details"
import { usageSnippets } from "./usage"

const sources = import.meta.glob<string>(
  [
    "../../../../packages/registry/src/**/*.{ts,tsx,css}",
    "!../../../../packages/registry/src/ark-preview-generated/**",
  ],
  {
    query: "?raw",
    import: "default",
  },
)

const previewSources = import.meta.glob<string>(
  [
    "./previews/*.tsx",
    "./previews/{base-ui,ark-ui,provider-shared}/*.tsx",
    "./previews/{base-ui,ark-ui,provider-shared}/message-examples/*.tsx",
    "./previews/ark-ui/toolbar-examples/*.tsx",
  ],
  {
    query: "?raw",
    import: "default",
  },
)

const arkSharedSources = import.meta.glob<string>(
  "./previews/provider-shared/{*,message-examples/*}.tsx",
  { import: "default", query: "?ark-preview-source" },
)

function getPreviewSource(provider: ComponentProvider, path: string) {
  const sharedPath = `./previews/provider-shared/${path}.tsx`

  return (
    previewSources[`./previews/${provider}/${path}.tsx`] ??
    (provider === "ark-ui" ? arkSharedSources : previewSources)[sharedPath] ??
    previewSources[`./previews/${path}.tsx`]
  )
}

const documentationSources = import.meta.glob<(typeof componentDocs)[number]>(
  ["../../public/r/docs/*.json", "../../public/r/ark-ui/docs/*.json"],
  { import: "default" },
)

const slugSchema = z
  .string()
  .regex(/^[a-z0-9-]+$/, { error: "Invalid component name" })

export async function getDocumentation({
  data,
  provider = "base-ui",
}: {
  data: string
  provider?: ComponentProvider
}) {
  const ark = provider === "ark-ui"
  const registryPath = ark ? "../../public/r/ark-ui" : "../../public/r"

  const slug = slugSchema.parse(data)
  const items = getDocumentationItems(slug)

  const docs = await Promise.all(
    items.map((item) => {
      const load =
        documentationSources[`${registryPath}/docs/${item.name}.json`]

      if (!load) throw new Error(`Missing API reference: ${item.name}`)

      return load()
    }),
  )

  const examplesDirectory = `${slug}-examples`

  const previewLoader =
    slug === "message"
      ? getPreviewSource(provider, `${examplesDirectory}/basic-conversation`)
      : getPreviewSource(provider, slug)

  const previewSource =
    slug === "chart"
      ? (usageSnippets.get(slug) ?? null)
      : previewLoader
        ? rewriteImports(await previewLoader())
        : null

  const sharedExampleLoader =
    slug === "message"
      ? getPreviewSource(provider, `${examplesDirectory}/message-demo-parts`)
      : undefined

  const sharedExampleSource = sharedExampleLoader
    ? rewriteImports(await sharedExampleLoader())
    : null

  const exampleDetails =
    slug === "message"
      ? messageExampleDetails
      : slug === "toolbar" && ark
        ? [recordToolbarExample]
        : []

  const examples = await Promise.all(
    exampleDetails.map(async (example) => {
      const load = getPreviewSource(
        provider,
        `${examplesDirectory}/${example.id}`,
      )

      if (!load) throw new Error(`Missing example source: ${example.id}`)

      return { ...example, source: rewriteImports(await load()) }
    }),
  )

  const usage = ark ? "" : (usageSnippets.get(slug) ?? "")

  const allItems = ark
    ? []
    : getRequiredItems(
        slug,
        [
          previewSource,
          sharedExampleSource,
          ...examples.map(({ source }) => source),
        ].join("\n"),
      )

  const files = [
    ...new Map(
      allItems.flatMap((item) => item.files).map((file) => [file.path, file]),
    ).values(),
  ]

  const api = items
    .filter((item) => item.type === "registry:ui")
    .flatMap((item) => {
      const reference = docs.find((entry) => entry.name === item.name)

      if (!reference) throw new Error(`Missing API reference: ${item.name}`)
      const names = new Set(reference.parts.map((part) => part.name))

      return reference.parts.map((part) => {
        const apiPart = { ...part }

        if (part.aliasOf && names.has(part.aliasOf)) {
          apiPart.props = []
          apiPart.parameters = []
          apiPart.propVariants = []
          apiPart.signatures = []
        }

        return {
          ...apiPart,
          id: `${item.name}:${part.name}`,
        }
      })
    })

  return {
    title: items.map((item) => item.title).join(" + "),
    description: items.map((item) => item.description).join(" "),
    usage,
    provider,
    previewSource,
    sharedExampleSource,
    examples,
    notes: items.flatMap((item) => {
      const doc = docs.find((entry) => entry.name === item.name)

      return doc ? [doc.usage, ...doc.notes] : []
    }),
    dependencies: [
      ...new Set(allItems.flatMap((item) => item.dependencies)),
    ].sort(),
    devDependencies: [
      ...new Set(allItems.flatMap((item) => item.devDependencies)),
    ].sort(),
    peerDependencies: [
      ...new Set(allItems.flatMap((item) => item.peerDependencies)),
    ].sort(),
    installNames: items.map((item) => item.name),
    requiredItems: allItems.map((item) => ({
      name: item.name,
      title: item.title,
    })),
    files: await Promise.all(
      files.map(async (file) => {
        const load =
          sources[
            `../../../../packages/registry/src/${getSourcePath(file, provider)}`
          ]

        if (!load) throw new Error(`Missing canonical source: ${file.path}`)

        return {
          path: file.path,
          target: `src/${file.path}`,
          content: rewriteImports(await load()),
        }
      }),
    ),
    api: api.map((part) => ({
      ...part,
      props: part.props.filter(
        (prop) => !prop.source.startsWith("@types/react"),
      ),
    })),
  }
}
