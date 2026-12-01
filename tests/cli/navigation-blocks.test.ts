import { afterAll, beforeAll, expect, test } from "bun:test"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

import { packPublicCli, run, saveLogs, writeViteApp } from "./public-fixture"

const registryRoot = resolve(
  import.meta.dirname,
  "../../packages/registry/dist/r",
)

const directory = mkdtempSync(join(tmpdir(), "yopem-navigation-blocks-"))

const logs: string[] = []

const registryUrl = process.env.YOPEM_TEST_REGISTRY

const server = registryUrl
  ? undefined
  : Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      async fetch(request) {
        const pathname = new URL(request.url).pathname

        const name = /^\/r\/((?:ark-ui\/)?[a-z0-9-]+\.json)$/.exec(
          pathname,
        )?.[1]

        if (!name) return new Response(null, { status: 404 })

        const file = Bun.file(join(registryRoot, name))
        const status = (await file.exists()) ? 200 : 404
        logs.push(`GET ${pathname}: ${status}`)

        return new Response(status === 200 ? file : null, { status })
      },
    })

const registry = registryUrl ?? (server && new URL("/r", server.url).href)

let archives: Awaited<ReturnType<typeof packPublicCli>>

beforeAll(async () => {
  archives = await packPublicCli(logs, directory)
}, 120_000)

afterAll(async () => {
  await server?.stop(true)
  saveLogs("navigation-blocks", logs)
  rmSync(directory, { recursive: true, force: true })
})

for (const [provider, excluded] of [
  ["base-ui", "@ark-ui/react"],
  ["ark-ui", "@base-ui/react"],
] as const) {
  for (const [name, component, count] of [
    ["header", "Header", 10],
    ["footer", "Footer", 10],
    ["pricing", "Pricing", 5],
    ["profile", "Profile", 5],
    ["onboarding", "Onboarding", 5],
    ["feed", "Feed", 5],
    ["blog-post", "BlogPost", 5],
    ["dashboard", "Dashboard", 5],
    ["account", "Account", 5],
    ["notification", "Notification", 5],
    ["security", "Security", 5],
    ["billing", "Billing", 5],
    ["team", "Team", 5],
    ["member", "Member", 5],
    ["customer", "Customer", 5],
    ["project", "Project", 5],
    ["file", "File", 5],
    ["integration", "Integration", 5],
  ] as const) {
    test(`packed CLI installs and builds all ${count} ${provider} ${name} blocks`, async () => {
      const numbers = Array.from({ length: count }, (_, index) =>
        String(index + 1).padStart(2, "0"),
      )

      if (!registry) throw new Error("Missing test registry")
      const registryArgs = ["--registry", registry]
      const project = join(directory, `${provider}-${name}`)
      writeViteApp(
        project,
        `import { createRoot } from "react-dom/client"
${numbers.map((number) => `import { ${component}${number} } from "@/components/blocks/${name}-${number}"`).join("\n")}

const container = document.getElementById("root")
if (!container) throw new Error("Missing app root")
createRoot(container).render(<>
${numbers.map((number) => `<${component}${number} />`).join("\n")}
</>)
`,
      )

      await run(
        logs,
        project,
        "bun",
        "add",
        "--prefer-offline",
        "-d",
        ...archives,
      )
      const cli = ["bunx", "--no-install", "yopem-ui"]
      await run(
        logs,
        project,
        ...cli,
        "init",
        "--framework",
        "vite",
        "--provider",
        provider,
        ...registryArgs,
      )

      const prefix = provider === "ark-ui" ? "ark-ui/" : ""

      for (const number of numbers) {
        const block = `${name}-${number}`
        const path = `src/components/blocks/${block}.tsx`
        await run(logs, project, ...cli, "add", block, ...registryArgs)

        if (server) expect(logs).toContain(`GET /r/${prefix}${block}.json: 200`)
        expect(await Bun.file(join(project, path)).exists(), path).toBe(true)
      }

      const tree = await run(logs, project, "bun", "pm", "ls", "--all")
      expect(tree).not.toContain(`${excluded}@`)
      await run(logs, project, "bun", "run", "build")
    }, 240_000)
  }
}
