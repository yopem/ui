import type { RegistryItem } from "@registry/schema"

import { sourceItems } from "@registry/items/index"
import { registryItemSchema } from "@registry/schema"
import { createHash } from "node:crypto"
import { readFile, readdir } from "node:fs/promises"
import { join, posix, relative, sep } from "node:path"
import ts from "typescript-api"

import manifest from "#manifest"

const directory = join(import.meta.dirname, "providers/ark-ui-svelte")

const nativeDescriptions = new Map([
  [
    "base",
    "Provides native CSS tokens, reset styles, and component styles for Svelte.",
  ],
  ["box", "Wraps content with a native element and accepts native attributes."],
  ["rating", "Provides a keyboard-accessible star rating with Ark UI Svelte."],
  [
    "input",
    "Provides a styled text input with native attributes and Svelte value binding.",
  ],
  ["form", "Groups form controls for native submission and validation."],
])

function owner(path: string) {
  if (path === "styles/styles.css" || path === "styles/catalog.css")
    return "base"

  if (path.startsWith("theme/")) return "theme"

  if (path.startsWith("hooks/"))
    return path.slice("hooks/".length).split(".")[0]

  if (path.startsWith("components/ui/")) return path.split("/")[2]

  return undefined
}

function imports(path: string, text: string) {
  const scripts = path.endsWith(".svelte")
    ? Array.from(
        text.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g),
        (match) => match[1],
      )
    : [text]

  return scripts.flatMap((script) =>
    ts
      .preProcessFile(script, true, true)
      .importedFiles.map((file) => file.fileName),
  )
}

export async function buildSvelteItems(version: string) {
  const entries = await readdir(directory, {
    recursive: true,
    withFileTypes: true,
  })

  const contents = new Map(
    await Promise.all(
      entries
        .filter((entry) => entry.isFile())
        .map(async (entry) => {
          const file = join(entry.parentPath, entry.name)

          return [
            relative(directory, file).split(sep).join("/"),
            await readFile(file, "utf8"),
          ] as const
        }),
    ),
  )

  return sourceItems.map((item) => {
    const files = new Map<string, NonNullable<RegistryItem["files"]>[number]>()
    const dependencies = new Set<string>()

    const registryDependencies = new Set<string>(
      item.name === "base" ? [] : ["base"],
    )

    function visit(path: string) {
      if (files.has(path)) return
      const source = contents.get(path)

      if (source === undefined)
        throw new Error(`Missing ${item.name} source: ${path}`)

      const type = path.endsWith(".css")
        ? "registry:style"
        : path.startsWith("hooks/")
          ? "registry:hook"
          : path.startsWith("components/")
            ? "registry:ui"
            : "registry:lib"

      const file = {
        path,
        target: `@/${path}`,
        type,
        content: source,
        integrity: "",
      } satisfies RegistryItem["files"][number]

      files.set(path, file)

      for (const spec of new Set(imports(path, source))) {
        if (!spec.startsWith(".") && !spec.startsWith("@registry/")) {
          const name = spec
            .split("/")
            .slice(0, spec.startsWith("@") ? 2 : 1)
            .join("/")

          if (name === "svelte") continue

          const entry = Object.entries(manifest.dependencies).find(
            ([key]) => key === name,
          )

          if (!entry) throw new Error(`Missing package ${name} for ${path}`)
          dependencies.add(`${name}@${entry[1]}`)
          continue
        }

        const candidate = spec.startsWith(".")
          ? posix.join(posix.dirname(path), spec)
          : spec.replace(/^@registry\/(?:providers\/ark-ui-svelte\/)?/, "")

        const target = [
          candidate,
          `${candidate}.ts`,
          `${candidate}.svelte.ts`,
          `${candidate}/index.ts`,
        ].find((key) => contents.has(key))

        if (!target) throw new Error(`Cannot resolve ${spec} in ${path}`)
        const dependency = owner(target)

        if (dependency && dependency !== item.name)
          registryDependencies.add(dependency)
        else visit(target)

        if (
          posix.dirname(path) !== posix.dirname(target) ||
          !spec.startsWith(".")
        ) {
          for (const quote of ['"', "'"])
            file.content = file.content.replaceAll(
              `${quote}${spec}${quote}`,
              `${quote}@/${target}${quote}`,
            )
        }
      }

      file.integrity = `sha256-${createHash("sha256").update(file.content).digest("base64")}`
    }

    if (item.categories.includes("blocks"))
      visit(`components/blocks/${item.name}.svelte`)
    else if (item.name === "base") {
      visit("styles/styles.css")
      visit("styles/catalog.css")
      visit("styles/tokens.css")
    } else if (item.name === "theme") visit("theme/index.ts")
    else if (item.type === "registry:hook")
      visit(
        [`hooks/${item.name}.ts`, `hooks/${item.name}.svelte.ts`].find((path) =>
          contents.has(path),
        ) ?? `hooks/${item.name}.ts`,
      )
    else visit(`components/ui/${item.name}/index.ts`)

    return registryItemSchema.parse({
      ...item,
      description: nativeDescriptions.get(item.name) ?? item.description,
      $schema: "https://ui.yopem.com/schema/registry-item.json",
      registryVersion: version,
      schemaVersion: 1,
      dependencies: [...dependencies].sort(),
      devDependencies: [],
      peerDependencies: ["svelte@^5.59.2"],
      registryDependencies: [...registryDependencies].sort(),
      docs: undefined,
      files: [...files.values()],
    })
  })
}
