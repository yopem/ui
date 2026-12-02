import { afterAll, beforeAll, expect, test } from "bun:test"
import { createHash } from "node:crypto"
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

import { run, saveLogs } from "./public-fixture"

const root = resolve(import.meta.dirname, "../..")

const directory = mkdtempSync(join(tmpdir(), "yopem-svelte-"))

const archive = join(directory, "cli.tgz")

const logs: string[] = []

let label = "Accept terms"

function file(target: string, type: string, content: string) {
  return {
    target,
    type,
    path: target.slice(2),
    content,
    integrity: `sha256-${createHash("sha256").update(content).digest("base64")}`,
  }
}

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  fetch(request) {
    const path = new URL(request.url).pathname
    logs.push(`GET ${path}`)
    const name = /^\/r\/ark-ui-svelte\/(base|checkbox)\.json$/.exec(path)?.[1]

    if (!name) return new Response(null, { status: 404 })

    return Response.json({
      schemaVersion: 1,
      name,
      type: name === "base" ? "registry:style" : "registry:ui",
      title: name,
      description: name,
      registryVersion: label === "Accept terms" ? "1.0.0" : "1.0.1",
      categories: [],
      dependencies: name === "base" ? [] : ["@ark-ui/svelte@^5.25.2"],
      devDependencies: [],
      peerDependencies: [],
      registryDependencies: name === "base" ? [] : ["base"],
      files:
        name === "base"
          ? [
              file(
                "@/styles/styles.css",
                "registry:style",
                ":root { --yopem-test: 1; }\n",
              ),
            ]
          : [
              file(
                "@/lib/label.ts",
                "registry:lib",
                `export const label = ${JSON.stringify(label)}\n`,
              ),
              file(
                "@/components/ui/checkbox/index.ts",
                "registry:ui",
                'export { default as Checkbox } from "./checkbox.svelte"\n',
              ),
              file(
                "@/components/ui/checkbox/checkbox.svelte",
                "registry:ui",
                `<script lang="ts">
  import { Checkbox } from "@ark-ui/svelte/checkbox"
  import { label } from "@/lib/label.ts"
</script>
<Checkbox.Root><Checkbox.Control /><Checkbox.Label>{label}</Checkbox.Label><Checkbox.HiddenInput /></Checkbox.Root>
`,
              ),
            ],
    })
  },
})

const registry = new URL("/r", server.url).href

beforeAll(async () => {
  await run(
    logs,
    join(root, "packages/cli"),
    "bun",
    "pm",
    "pack",
    "--filename",
    archive,
  )
}, 120_000)

afterAll(async () => {
  await server.stop(true)
  saveLogs("svelte-consumer", logs)
  rmSync(directory, { recursive: true, force: true })
})

function write(project: string, path: string, content: string) {
  const target = join(project, path)
  mkdirSync(resolve(target, ".."), { recursive: true })
  writeFileSync(target, content)
}

function read(project: string, path: string) {
  return readFileSync(join(project, path), "utf8")
}

function cli(project: string, ...args: string[]) {
  return run(
    logs,
    project,
    "node",
    "node_modules/@yopem-ui/cli/dist/cli.js",
    ...args,
    "--registry",
    registry,
  )
}

async function rejectCli(project: string, expected: RegExp, ...args: string[]) {
  const child = Bun.spawn(
    [
      "node",
      "node_modules/@yopem-ui/cli/dist/cli.js",
      ...args,
      "--registry",
      registry,
    ],
    { cwd: project, stdout: "pipe", stderr: "pipe", timeout: 10_000 },
  )

  const [code, stdout, stderr] = await Promise.all([
    child.exited,
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
  ])

  logs.push(`${args.join(" ")}\nexit: ${code}\n${stdout}${stderr}`)
  expect(code).not.toBe(0)
  expect(stderr).toMatch(expected)
}

for (const framework of ["sveltekit", "astro"] as const) {
  test(`packed CLI installs and builds an Ark Svelte ${framework} consumer`, async () => {
    const kit = framework === "sveltekit"
    const project = join(directory, framework)
    const shared = join(project, "packages/ui")
    const ui = kit ? project : shared

    const layout = kit
      ? "src/routes/+layout.svelte"
      : "src/layouts/layout.astro"

    const config = kit ? "svelte.config.js" : "astro.config.mjs"

    const selector = kit
      ? ["--framework", framework]
      : [
          "--framework",
          framework,
          "--provider",
          "ark-ui-svelte",
          "--ui",
          "packages/ui",
        ]

    const packageText = JSON.stringify({
      name: `svelte-${framework}`,
      type: "module",
      private: true,
      packageManager: kit ? `bun@${Bun.version}` : undefined,
      workspaces: kit ? undefined : ["packages/*"],
      scripts: { build: kit ? "vite build" : "astro build" },
      dependencies: {
        svelte: "^5.57.1",
        ...(kit
          ? {
              "@sveltejs/kit": "^2.70.4",
              "@sveltejs/adapter-static": "^3.0.0",
              "@sveltejs/vite-plugin-svelte": "^7.3.2",
              vite: "^8.4.1",
              "@opentelemetry/api": "^1.0.0",
            }
          : { astro: "7.4.14" }),
      },
      devDependencies: { typescript: "^6.0.0" },
    })

    write(project, "package.json", packageText)

    if (kit) write(project, "bunfig.toml", '[install]\nprefer = "offline"\n')
    else write(project, ".npmrc", "audit=false\nfund=false\n")

    write(
      ui,
      "ui.json",
      JSON.stringify({
        version: 1,
        files: {},
        paths: { ui: "src/widgets", styles: "src/css", lib: "src/support" },
      }),
    )

    if (kit) {
      write(
        project,
        config,
        `import adapter from '@sveltejs/adapter-static'\nexport default { kit: { adapter: adapter(), alias: { '~/*': './src/*' } } }\n`,
      )
      write(
        project,
        "vite.config.js",
        `import { sveltekit } from '@sveltejs/kit/vite'\nexport default { plugins: [sveltekit()] }\n`,
      )
      write(
        project,
        "src/app.html",
        '<!doctype html><html lang="en"><head>%sveltekit.head%</head><body><div>%sveltekit.body%</div></body></html>',
      )
      write(project, "src/routes/+layout.ts", "export const prerender = true\n")
      write(
        project,
        "src/routes/+page.svelte",
        `<script lang="ts">import { Checkbox } from "@/widgets/checkbox"</script><Checkbox />`,
      )
      write(
        project,
        "tsconfig.json",
        JSON.stringify({ extends: "./.svelte-kit/tsconfig.json" }),
      )
    } else {
      write(
        shared,
        "package.json",
        JSON.stringify({
          name: "@fixture/ui",
          version: "1.0.0",
          type: "module",
          sideEffects: false,
        }),
      )
      write(shared, "src/.gitkeep", "")
      write(
        project,
        config,
        "import { defineConfig } from 'astro/config'\nexport default defineConfig({ integrations: [], vite: { resolve: { noExternal: ['existing-library'] } } })\n",
      )
      write(
        project,
        layout,
        '<html lang="en"><head><title>Smoke check</title></head><body><slot /></body></html>',
      )
      write(
        project,
        "tsconfig.json",
        JSON.stringify({ extends: "astro/tsconfigs/strict" }),
      )
      write(
        project,
        "src/smoke.svelte",
        `<script lang="ts">import { Checkbox } from '@fixture/ui/widgets/checkbox'\nimport { build } from '@/build.ts'</script><span>{build}</span><Checkbox />`,
      )
      write(project, "src/build.ts", 'export const build = "Svelte build"\n')
      write(
        project,
        "src/pages/index.astro",
        `---\nimport Layout from '@/layouts/layout.astro'\nimport Smoke from '@/smoke.svelte'\n---\n<Layout><Smoke client:load /></Layout>\n`,
      )
    }

    if (kit) {
      await run(logs, project, "bun", "add", "--prefer-offline", "-d", archive)
    } else {
      await run(logs, project, "npm", "install", "-D", archive)
      write(project, ".npmrc", "prefer-offline=true\naudit=false\nfund=false\n")
    }

    const initialManifest = read(ui, "ui.json")
    const initialConfig = read(project, config)

    const preview = await cli(
      project,
      "init",
      ...selector,
      "--guidance",
      "agents",
      "--dry-run",
    )

    expect(preview).toContain(`Dry run: ${framework}`)
    expect(preview).toContain("styles.css")
    expect(preview).not.toMatch(/stylex|@astrojs\/react|oxlint-plugin/i)
    expect(read(ui, "ui.json")).toBe(initialManifest)
    expect(read(project, config)).toBe(initialConfig)
    expect(await Bun.file(join(ui, "src/css/styles.css")).exists()).toBe(false)

    await cli(project, "init", ...selector, "--guidance", "agents")
    expect(read(ui, "ui.json")).toMatch(/"provider":\s*"ark-ui-svelte"/)
    expect(read(project, "AGENTS.md")).toContain(".svelte")
    expect(read(project, "AGENTS.md")).not.toMatch(/React|StyleX/)

    if (!kit) expect(read(project, config)).toContain("'existing-library'")

    const configured = [
      read(project, layout),
      read(project, config),
      read(ui, "ui.json"),
    ]

    await cli(
      project,
      "init",
      ...(kit ? [] : ["--ui", "packages/ui"]),
      "--guidance",
      "agents",
    )
    expect([
      read(project, layout),
      read(project, config),
      read(ui, "ui.json"),
    ]).toEqual(configured)
    await rejectCli(
      project,
      /cannot change provider/i,
      "init",
      ...selector.filter(
        (part) => part !== "--provider" && part !== "ark-ui-svelte",
      ),
      "--provider",
      "base-ui",
    )

    const target = kit ? project : "packages/ui"
    await cli(project, "add", "checkbox", "--cwd", target)
    const component = "src/widgets/checkbox/checkbox.svelte"
    expect(read(ui, component)).toContain(
      `${kit ? "@" : "@fixture/ui"}/support/label.ts`,
    )
    expect(read(ui, "package.json")).toContain('"@ark-ui/svelte"')
    expect(
      read(project, "package.json") + read(ui, "package.json"),
    ).not.toMatch(
      /"(?:react(?:-dom)?|@astrojs\/react|@ark-ui\/react|@base-ui\/react|@stylexjs\/[^" ]+)"/,
    )
    write(ui, component, `${read(ui, component)}\n<!-- local -->\n`)
    await rejectCli(
      project,
      /modified file/i,
      "update",
      "checkbox",
      "--cwd",
      target,
    )
    expect(read(ui, component)).toContain("<!-- local -->")
    label = "Approve terms"

    try {
      await cli(project, "update", "checkbox", "--cwd", target, "--force")
      expect(read(ui, component)).not.toContain("<!-- local -->")
      await run(logs, project, kit ? "bun" : "npm", "run", "build")
      expect(
        read(project, kit ? "build/index.html" : "dist/index.html"),
      ).toContain(label)

      const css = new Bun.Glob("**/*.css").scan({
        cwd: join(project, kit ? "build" : "dist"),
        absolute: true,
      })

      const assets = await Array.fromAsync(css, (asset) =>
        Bun.file(asset).text(),
      )

      expect(
        assets.join("\n") +
          read(project, kit ? "build/index.html" : "dist/index.html"),
      ).toContain("--yopem-test")
    } finally {
      label = "Accept terms"
    }
  }, 300_000)
}
