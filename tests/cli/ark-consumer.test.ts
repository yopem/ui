import type { JsonValue } from "@cli/install"

import { isRecord } from "@cli/install"
import { afterAll, beforeAll, expect, test } from "bun:test"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

import { packPublicCli, run, saveLogs, writeViteApp } from "./public-fixture"

const root = resolve(import.meta.dirname, "../..")

const registryRoot = join(root, "packages/registry/dist/r")

const consumers = [
  {
    provider: "ark-ui",
    dependency: "@ark-ui/react",
    excluded: "@base-ui/react",
    handler: "(details) => setChecked(details.checked === true)",
    composition: "asChild",
    unsupported: "render",
  },
  {
    provider: "base-ui",
    dependency: "@base-ui/react",
    excluded: "@ark-ui/react",
    handler: "(next, details) => { if (!details.isCanceled) setChecked(next) }",
    composition: "render",
    unsupported: "asChild",
  },
] as const

const directory = mkdtempSync(join(tmpdir(), "yopem-packed-providers-"))

const logs: string[] = []

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  async fetch(request) {
    const pathname = new URL(request.url).pathname
    const name = /^\/r\/((?:ark-ui\/)?[a-z0-9-]+\.json)$/.exec(pathname)?.[1]

    if (!name) return new Response(null, { status: 404 })

    const file = Bun.file(join(registryRoot, name))
    const exists = await file.exists()
    logs.push(`GET ${pathname}: ${exists ? 200 : 404}`)

    return exists ? new Response(file) : new Response(null, { status: 404 })
  },
})

const registry = ["--registry", new URL("/r", server.url).href]

let archives: Awaited<ReturnType<typeof packPublicCli>>

beforeAll(async () => {
  for (const name of [
    "base.json",
    "ark-ui/base.json",
    "checkbox.json",
    "ark-ui/checkbox.json",
  ]) {
    const path = join(registryRoot, name)
    expect(
      await Bun.file(path).exists(),
      `Missing ${path}. Run bun run registry:build first.`,
    ).toBe(true)
  }

  archives = await packPublicCli(logs, directory)
}, 120_000)

afterAll(async () => {
  await server.stop(true)
  saveLogs("ark-consumer", logs)
  rmSync(directory, { recursive: true, force: true })
})

for (const {
  provider,
  dependency,
  excluded,
  handler,
  composition,
  unsupported,
} of consumers) {
  test(`packed CLI builds the ${provider} Checkbox and block consumer`, async () => {
    const project = join(directory, provider)
    writeViteApp(
      project,
      `import { useState, type ComponentProps } from "react"
import { createRoot } from "react-dom/client"
import { Checkbox } from "@/components/ui/checkbox"

type CheckboxProps = ComponentProps<typeof Checkbox>
const compositionProp: Extract<"${composition}", keyof CheckboxProps> = "${composition}"
const excludesOtherProvider: "${unsupported}" extends keyof CheckboxProps ? false : true = true

function App() {
  const [checked, setChecked] = useState(false)

  return <Checkbox data-composition={compositionProp} data-native-contract={excludesOtherProvider} aria-label="Accept terms" checked={checked} onCheckedChange={${handler}} />
}

const container = document.getElementById("root")
if (!container) throw new Error("Missing app root")
createRoot(container).render(<App />)
`,
    )
    writeFileSync(
      join(project, "tsconfig.app.json"),
      JSON.stringify({
        extends: "./tsconfig.json",
        compilerOptions: {
          module: "esnext",
          moduleResolution: "bundler",
          target: "esnext",
          types: ["vite/client", "node"],
        },
        include: ["src"],
      }),
    )
    await run(
      logs,
      project,
      "bun",
      "add",
      "--prefer-offline",
      "-d",
      ...archives,
      "@types/node",
      "@types/react@19",
      "@types/react-dom@19",
    )
    await run(
      logs,
      project,
      "bunx",
      "--no-install",
      "yopem-ui",
      "init",
      "--framework",
      "vite",
      ...registry,
      ...(provider === "ark-ui" ? ["--provider", provider] : []),
    )

    if (provider === "base-ui") {
      const path = join(project, "ui.json")
      const manifest: JsonValue = await Bun.file(path).json()

      if (!isRecord(manifest)) throw new Error(`Invalid ${path}`)

      delete manifest.provider
      writeFileSync(path, JSON.stringify(manifest))
    }

    await run(
      logs,
      project,
      "bunx",
      "--no-install",
      "yopem-ui",
      "add",
      "checkbox",
      ...registry,
    )

    for (const [group, count] of [
      ["login", 5],
      ["signup", 5],
      ["sidebar", 16],
    ] as const) {
      for (let index = 1; index <= count; index++) {
        const block = `${group}-${String(index).padStart(2, "0")}`
        await run(
          logs,
          project,
          "bunx",
          "--no-install",
          "yopem-ui",
          "add",
          block,
          ...registry,
        )
        expect(
          await Bun.file(
            join(project, `src/components/blocks/${block}.tsx`),
          ).exists(),
        ).toBe(true)
      }
    }

    const tree = await run(logs, project, "bun", "pm", "ls", "--all")
    expect(tree).toContain(`${dependency}@`)
    expect(tree).not.toContain(`${excluded}@`)
    await run(
      logs,
      project,
      join(root, "node_modules/.bin/tsc"),
      "--project",
      "tsconfig.app.json",
    )
    await run(logs, project, "bun", "run", "build")
    logs.push(
      `Verified ${provider}: copied Checkbox callback, Vite build, and installed dependency tree`,
    )
  }, 240_000)
}
