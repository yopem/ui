import { execFileSync } from "node:child_process"
import { mkdirSync, mkdtempSync, rmSync, symlinkSync } from "node:fs"
import { readFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import { createServer, type PluginOption } from "vite"

const root = import.meta.dirname

const workspace = fileURLToPath(new URL("../../..", import.meta.url))

const registry = fileURLToPath(
  new URL("../../../packages/registry/", import.meta.url),
)

const provider = `${registry}src/providers/ark-ui-svelte`

const docs = createRequire(
  new URL("../../../apps/docs/package.json", import.meta.url),
)

const integration = createRequire(docs.resolve("@astrojs/svelte"))

const sveltePlugin: unknown = integration("@sveltejs/vite-plugin-svelte")

function hasSveltePlugin<Value>(
  value: Value,
): value is Value & { svelte: () => PluginOption } {
  const factory: unknown = Object.getOwnPropertyDescriptor(
    Object(value),
    "svelte",
  )?.value

  return factory instanceof Function
}

if (!hasSveltePlugin(sveltePlugin))
  throw new Error("Cannot load Astro's Svelte Vite plugin.")

const artifacts = `${workspace}/test-results`

mkdirSync(artifacts, { recursive: true })

const installed = mkdtempSync(`${artifacts}/svelte-exports-`)

process.on("exit", () => rmSync(installed, { recursive: true, force: true }))

process.on("SIGTERM", () => process.exit())

symlinkSync(`${registry}node_modules`, `${installed}/node_modules`, "junction")

execFileSync(
  "bun",
  [
    "--tsconfig-override",
    `${registry}tsconfig.json`,
    `${root}/install.ts`,
    installed,
  ],
  { stdio: "inherit" },
)

const template = await readFile(new URL("index.html", import.meta.url), "utf8")

const entry = template.replace("./parity.svelte", `/@fs${root}/parity.svelte`)

const installedEntry = template
  .replace("./parity.svelte", `/@fs${root}/installed.svelte`)
  .replace(
    "@registry/providers/ark-ui-svelte/styles/styles.css",
    "@/styles/styles.css",
  )
  .replace('<main id="fixture"></main>', '<div id="fixture"></div>')

const server = await createServer({
  configFile: false,
  root: registry,
  cacheDir: `${workspace}/node_modules/.vite-svelte-parity`,
  plugins: [
    {
      name: "svelte-parity-fixture",
      enforce: "pre",
      configureServer(vite) {
        vite.middlewares.use((request, response, next) => {
          if (request.url?.split("?")[0] !== "/") return next()

          async function respond() {
            try {
              const scenario = new URL(
                request.url ?? "/",
                "http://localhost",
              ).searchParams.get("parity")

              const html = await vite.transformIndexHtml(
                "/",
                scenario === "installed" ? installedEntry : entry,
              )

              response.setHeader("Content-Type", "text/html")
              response.end(html)
            } catch (error) {
              next(error)
            }
          }

          void respond()
        })
      },
      resolveId(source, importer, options) {
        if (
          importer?.startsWith(root) &&
          /^(?:svelte|@tanstack\/charts|@ark-ui\/svelte)(?:\/|$)/.test(source)
        ) {
          return this.resolve(source, `${registry}package.json`, options)
        }
      },
    },
    sveltePlugin.svelte(),
  ],
  resolve: {
    alias: { "@registry/providers/ark-ui-svelte": provider, "@": installed },
    dedupe: ["svelte"],
  },
  server: {
    fs: { allow: [workspace] },
    host: "127.0.0.1",
    port: 4179,
    strictPort: true,
  },
})

await server.listen()

server.printUrls()
