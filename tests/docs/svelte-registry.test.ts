import { registryItemSchema, registrySchema } from "@registry/schema"
import { expect, test } from "bun:test"
import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"
import { z } from "zod"

const registry = new URL("../../packages/registry/dist/r/", import.meta.url)

function json(path: string) {
  return readFile(new URL(path, registry), "utf8")
}

test("Svelte publishes the Ark inventory with native sources and verified integrity", async () => {
  const react = registrySchema.parse(
    JSON.parse(await json("ark-ui/registry.json")),
  )

  const svelte = registrySchema.parse(
    JSON.parse(await json("ark-ui-svelte/registry.json")),
  )

  const names = new Set(svelte.items.map(({ name }) => name))
  expect(names).toEqual(new Set(react.items.map(({ name }) => name)))

  for (const { name } of svelte.items) {
    const item = registryItemSchema.parse(
      JSON.parse(await json(`ark-ui-svelte/${name}.json`)),
    )

    const pinned = registryItemSchema.parse(
      JSON.parse(await json(`${svelte.version}/ark-ui-svelte/${name}.json`)),
    )

    if (name === "base" || name === "theme")
      expect(item.docs?.usage).toBeTruthy()
    expect(pinned).toEqual(item)
    expect(item.registryDependencies.every((dep) => names.has(dep))).toBe(true)
    expect(
      [
        ...item.dependencies,
        ...item.peerDependencies,
        ...item.devDependencies,
      ].join(" "),
    ).not.toMatch(/react|@base-ui/)

    for (const file of item.files) {
      expect(file.target).not.toMatch(/\.[jt]sx$/)
      expect(file.content).toBeDefined()
      expect(file.content).not.toContain("@registry/")
      expect(file.integrity).toBe(
        `sha256-${createHash("sha256")
          .update(file.content ?? "")
          .digest("base64")}`,
      )
    }
  }
})

const apiDoc = z.object({
  exports: z.array(
    z.object({
      name: z.string(),
      props: z.array(z.object({ name: z.string(), type: z.string() })),
    }),
  ),
})

test("native API references include public hook inputs and re-exports", async () => {
  const hook = apiDoc.parse(
    JSON.parse(await json("ark-ui-svelte/docs/use-media-query.json")),
  )

  expect(
    hook.exports
      .find((part) => part.name === "useMediaQuery")
      ?.props.map((prop) => prop.name),
  ).toContain("query")

  const sidebar = apiDoc.parse(
    JSON.parse(await json("ark-ui-svelte/docs/sidebar-13.json")),
  )

  expect(sidebar.exports[0]?.props).toContainEqual({
    name: "defaultOpen",
    type: "boolean",
  })

  const chart = apiDoc.parse(
    JSON.parse(await json("ark-ui-svelte/docs/chart.json")),
  )

  const names = chart.exports.map((part) => part.name)

  for (const name of ["Chart", "ChartConfig", "useChart"])
    expect(names).toContain(name)
})
