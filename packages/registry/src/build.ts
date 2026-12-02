import type { SourceItem } from "@registry/items/types"

import { blockItems } from "@registry/items/blocks"
import { brandLogoItem } from "@registry/items/brand-logo"
import { sourceItems } from "@registry/items/index"
import { registryItemSchema, registrySchema } from "@registry/schema"
import { getSourcePath, rewriteImports } from "@registry/source-files"
import { createHash } from "node:crypto"
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { z } from "zod"

import { componentDocs, createComponentDocs } from "./docs"
import { compactDocs, extractDocs } from "./docs-extract"
import { getSvelteApi } from "./svelte-docs"
import { buildSvelteItems } from "./svelte-registry"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")

const projectRoot = resolve(root, "../..")

const dist = resolve(root, "dist")

const version = "0.1.0"

const schemaBase = "https://ui.yopem.com/schema"

function integrity(content: string) {
  return `sha256-${createHash("sha256").update(content).digest("base64")}`
}

async function writeJson<Value>(path: string, value: Value) {
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`)
}

async function buildItem(sourceItem: SourceItem, ark = false) {
  const files = await Promise.all(
    sourceItem.files.map(async (file) => {
      const sourcePath = getSourcePath(file, ark ? "ark-ui" : "base-ui")

      const content = rewriteImports(
        await readFile(resolve(root, "src", sourcePath), "utf8"),
      )

      return {
        path: file.path,
        target: file.target,
        type: file.type,
        content,
        integrity: integrity(content),
      }
    }),
  )

  return registryItemSchema.parse({
    ...sourceItem,
    dependencies: ark
      ? [
          ...sourceItem.dependencies.filter(
            (dependency) => !dependency.startsWith("@base-ui/react"),
          ),
          ...(files.some(({ content }) => content.includes("@ark-ui/react"))
            ? ["@ark-ui/react@^5.40.1"]
            : []),
        ]
      : sourceItem.dependencies,
    $schema: `${schemaBase}/registry-item.json`,
    files,
    registryVersion: version,
    schemaVersion: 1,
  })
}

await rm(dist, { force: true, recursive: true })

const items = await Promise.all(sourceItems.map((item) => buildItem(item)))

const brandLogo = await buildItem(brandLogoItem)

await writeJson(resolve(dist, "private/r", `${brandLogo.name}.json`), brandLogo)

async function publish(
  items: Awaited<ReturnType<typeof buildItem>>[],
  provider: string,
) {
  for (const item of items) {
    await writeJson(resolve(dist, "r", provider, `${item.name}.json`), item)
    await writeJson(
      resolve(dist, "r", version, provider, `${item.name}.json`),
      item,
    )
  }

  const registry = registrySchema.parse({
    $schema: `${schemaBase}/registry.json`,
    homepage: "https://ui.yopem.com",
    items: items.map(
      ({ $schema: _, registryVersion: __, schemaVersion: ___, ...item }) => ({
        ...item,
        files: item.files.map(({ content: ____, ...file }) => file),
      }),
    ),
    name: "yopem-ui",
    schemaVersion: 1,
    version,
  })

  await writeJson(resolve(dist, "r", provider, "registry.json"), registry)

  if (provider)
    await writeJson(
      resolve(dist, "r", version, provider, "registry.json"),
      registry,
    )
}

await publish(items, "")

const arkItems = await Promise.all(
  sourceItems.map((item) => buildItem(item, true)),
)

const arkDocs = createComponentDocs(
  compactDocs(extractDocs(true)),
  arkItems,
  true,
)

const docsByName = new Map(arkDocs.map((doc) => [doc.name, doc]))

for (const item of arkItems) {
  const doc = docsByName.get(item.name)

  if (item.docs && doc)
    item.docs = {
      usage: doc.usage,
      api: doc.parts
        .map(({ name }) => name)
        .filter((name) => !name.includes(".")),
    }
}

await publish(arkItems, "ark-ui")

const svelteItems = await buildSvelteItems(version)

const svelteRoot = resolve(root, "src/providers/ark-ui-svelte")

const svelteCatalog = []

for (const item of svelteItems) {
  if (item.type !== "registry:ui" && item.type !== "registry:hook") continue

  const preview = await readFile(
    resolve(svelteRoot, "previews", `${item.name}.svelte`),
    "utf8",
  )

  const api = getSvelteApi(item, preview)
  item.docs = {
    api: api.exports.map((part) => part.name),
    usage: preview.replaceAll("@registry/providers/ark-ui-svelte/", "@/"),
  }

  const group = item.categories.includes("blocks")
    ? "Blocks"
    : item.type === "registry:hook"
      ? "Hooks"
      : item.categories.includes("layout")
        ? "Layout"
        : item.categories.includes("typography")
          ? "Typography"
          : "Components"

  svelteCatalog.push({
    name: item.name,
    title: item.title,
    description: item.description,
    group,
  })
  await writeJson(resolve(svelteRoot, "docs", `${item.name}.json`), api)
  await writeJson(
    resolve(dist, "r/ark-ui-svelte/docs", `${item.name}.json`),
    api,
  )
}

await writeJson(resolve(svelteRoot, "docs-index.generated.json"), {
  schemaVersion: 1,
  items: svelteCatalog,
})

await writeJson(resolve(dist, "r/ark-ui-svelte/docs.json"), svelteCatalog)

await publish(svelteItems, "ark-ui-svelte")

const blockNames = new Set(blockItems.map(({ name }) => name))

async function publishDocs(docs: typeof componentDocs, provider: string) {
  const publicDocs = docs.filter(({ name }) => !blockNames.has(name))

  for (const doc of publicDocs) {
    await writeJson(
      resolve(dist, "r", provider, "docs", `${doc.name}.json`),
      doc,
    )
  }

  await writeJson(
    resolve(dist, "r", provider, "docs.json"),
    publicDocs.map(({ parts: _, ...doc }) => ({
      ...doc,
      apiUrl: `/r/${provider ? `${provider}/` : ""}docs/${doc.name}.json`,
    })),
  )
}

await publishDocs(componentDocs, "")

await publishDocs(arkDocs, "ark-ui")

await writeJson(
  resolve(dist, "schema", "registry.json"),
  z.toJSONSchema(registrySchema),
)

await writeJson(
  resolve(dist, "schema", "registry-item.json"),
  z.toJSONSchema(registryItemSchema),
)

const publicDir = resolve(projectRoot, "apps/docs/public")

await rm(resolve(publicDir, "r"), { force: true, recursive: true })

await rm(resolve(publicDir, "schema"), { force: true, recursive: true })

await cp(resolve(dist, "r"), resolve(publicDir, "r"), { recursive: true })

await cp(resolve(dist, "schema"), resolve(publicDir, "schema"), {
  recursive: true,
})

console.info(`Built ${items.length} registry items for ${version}`)
