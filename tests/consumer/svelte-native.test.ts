import { chromium } from "@playwright/test"
import { run, saveLogs } from "@tests/cli/public-fixture"
import { expect, test } from "bun:test"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

const root = resolve(import.meta.dirname, "../..")

const registry = join(root, "apps/docs/public")

const results = join(root, "test-results/cli/svelte-native")

const example = `<script lang="ts">
  import { onMount } from "svelte"
  import { Checkbox } from "@consumer/ui/widgets/checkbox"
  import { Dialog, DialogBackdrop, DialogClose, DialogDescription, DialogPopup, DialogPortal, DialogTitle, DialogTrigger, DialogViewport } from "@consumer/ui/widgets/dialog"
  import Team from "@consumer/ui/sections/blocks/team-05.svelte"
  import Login from "@consumer/ui/sections/blocks/login-01.svelte"

  let ready = $state(false)
  let email = $state("")
  onMount(() => { ready = true })
</script>

<main data-ready={ready}>
  <Checkbox>Send order updates</Checkbox>
  <Dialog>
    <DialogTrigger>Review preferences</DialogTrigger>
    <DialogPortal>
      <DialogBackdrop />
      <DialogViewport>
        <DialogPopup>
          <DialogTitle>Preferences</DialogTitle>
          <DialogDescription>Review your order settings.</DialogDescription>
          <DialogClose>Cancel</DialogClose>
        </DialogPopup>
      </DialogViewport>
    </DialogPortal>
  </Dialog>
  <section aria-label="Team fixture"><Team /></section>
  <Login onSubmit={(data) => { email = String(data.get("email")) }} />
  <output>{email}</output>
</main>
`

function write(project: string, path: string, content: string) {
  const file = join(project, path)
  mkdirSync(resolve(file, ".."), { recursive: true })
  writeFileSync(file, content)
}

function createApp(project: string, framework: "sveltekit" | "astro") {
  const kit = framework === "sveltekit"
  const shared = join(project, "packages/ui")
  write(
    project,
    "package.json",
    JSON.stringify({
      name: `yopem-native-${framework}`,
      type: "module",
      private: true,
      packageManager: kit ? `bun@${Bun.version}` : undefined,
      workspaces: ["packages/*"],
      scripts: { build: kit ? "vite build" : "astro build" },
      dependencies: {
        svelte: "5.59.2",
        ...(kit
          ? {
              "@sveltejs/kit": "2.70.4",
              "@sveltejs/adapter-static": "3.0.10",
              "@sveltejs/vite-plugin-svelte": "7.3.2",
              "@opentelemetry/api": "1.9.0",
              vite: "8.4.1",
            }
          : { astro: "7.4.14" }),
      },
      devDependencies: { typescript: "6.0.2" },
    }),
  )
  write(
    shared,
    "package.json",
    JSON.stringify({
      name: "@consumer/ui",
      version: "1.0.0",
      type: "module",
      sideEffects: false,
    }),
  )
  write(
    shared,
    "ui.json",
    JSON.stringify({
      version: 1,
      files: {},
      paths: {
        components: "src/sections",
        ui: "src/widgets",
        styles: "src/css",
      },
    }),
  )
  mkdirSync(join(shared, "src"), { recursive: true })
  write(project, "src/example.svelte", example)

  if (kit) {
    write(project, "bunfig.toml", '[install]\nprefer = "offline"\n')
    write(
      project,
      "svelte.config.js",
      `import adapter from "@sveltejs/adapter-static"\nexport default { kit: { adapter: adapter() } }\n`,
    )
    write(
      project,
      "vite.config.js",
      `import { sveltekit } from "@sveltejs/kit/vite"\nexport default { plugins: [sveltekit()] }\n`,
    )
    write(
      project,
      "tsconfig.json",
      JSON.stringify({ extends: "./.svelte-kit/tsconfig.json" }),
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
      '<script lang="ts">import Example from "../example.svelte"</script><Example />',
    )
  } else {
    write(project, ".npmrc", "prefer-offline=true\naudit=false\nfund=false\n")
    write(
      project,
      "astro.config.mjs",
      'import { defineConfig } from "astro/config"\nexport default defineConfig({})\n',
    )
    write(
      project,
      "tsconfig.json",
      JSON.stringify({ extends: "astro/tsconfigs/strict" }),
    )
    write(
      project,
      "src/layouts/layout.astro",
      '<html lang="en"><head><title>Native Svelte</title></head><body><slot /></body></html>',
    )
    write(
      project,
      "src/pages/index.astro",
      '---\nimport Layout from "../layouts/layout.astro"\nimport Example from "../example.svelte"\n---\n<Layout><Example client:load /></Layout>',
    )
  }

  return shared
}

function serveFiles(directory: string, logs?: string[]) {
  return Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    async fetch(request) {
      const pathname = new URL(request.url).pathname

      if (!/^\/[a-z0-9/_.@-]*$/i.test(pathname) || pathname.includes("..")) {
        return new Response(null, { status: 404 })
      }

      const file = Bun.file(
        join(directory, pathname === "/" ? "index.html" : pathname),
      )

      const exists = await file.exists()
      logs?.push(`GET ${pathname}: ${exists ? 200 : 404}`)

      return exists ? new Response(file) : new Response(null, { status: 404 })
    },
  })
}

async function checkBrowser(output: string, framework: string, logs: string[]) {
  const server = serveFiles(output)

  try {
    const browser = await chromium.launch()

    try {
      const ssr = await browser.newPage({ javaScriptEnabled: false })
      ssr.setDefaultTimeout(15_000)

      try {
        const response = await ssr.goto(server.url.href)
        expect(response?.status()).toBe(200)
        await ssr.locator('main[data-ready="false"]').waitFor()
        await ssr
          .getByRole("region", { name: "Team fixture" })
          .locator('svg[aria-hidden="true"]')
          .first()
          .waitFor()
        await ssr
          .getByRole("checkbox", { name: "Send order updates" })
          .waitFor({ state: "attached" })
        await ssr.getByRole("button", { name: "Review preferences" }).waitFor()
        await ssr.getByRole("textbox", { name: "Email" }).waitFor()
        await ssr.getByRole("button", { name: "Login", exact: true }).waitFor()

        const spacing = await ssr
          .locator("html")
          .evaluate((html) =>
            getComputedStyle(html).getPropertyValue("--spacing").trim(),
          )

        expect(spacing).toMatch(/^0?\.25rem$/)
        write(results, `${framework}-ssr.html`, await ssr.content())
        logs.push(
          `${framework}: Checkbox, Dialog trigger and Login rendered without JavaScript; native --spacing=${spacing}`,
        )
      } finally {
        await ssr.close()
      }

      const page = await browser.newPage()
      page.setDefaultTimeout(15_000)
      const errors: string[] = []
      page.on("pageerror", (error) => errors.push(error.message))
      page.on("console", (message) => {
        if (message.type() === "error" || message.text().includes("hydration"))
          errors.push(message.text())
      })
      await page.goto(server.url.href)
      await page.locator('main[data-ready="true"]').waitFor()

      const checkbox = page.getByRole("checkbox", {
        name: "Send order updates",
      })

      expect(await checkbox.isChecked()).toBe(false)
      await page.getByText("Send order updates", { exact: true }).click()
      await page
        .locator('input[type="checkbox"]:checked')
        .waitFor({ state: "attached" })
      expect(await checkbox.isChecked()).toBe(true)

      const trigger = page.getByRole("button", { name: "Review preferences" })
      await trigger.press("Enter")
      const dialog = page.getByRole("dialog", { name: "Preferences" })
      await dialog.getByRole("button", { name: "Cancel" }).waitFor()
      await page.screenshot({ path: join(results, `${framework}-dialog.png`) })
      await page.keyboard.press("Escape")
      await dialog.waitFor({ state: "hidden" })
      await page
        .locator("button:focus")
        .filter({ hasText: "Review preferences" })
        .waitFor()

      await page
        .getByRole("textbox", { name: "Email" })
        .fill("test@example.com")
      await page
        .getByLabel("Password", { exact: true })
        .fill("not-a-real-password")
      await page.getByRole("button", { name: "Login", exact: true }).click()
      await page
        .getByRole("status")
        .filter({ hasText: /^test@example\.com$/ })
        .waitFor()
      logs.push(
        `${framework}: hydrated Checkbox toggled, Dialog opened and restored focus, Login submitted; browser errors: ${JSON.stringify(errors)}`,
      )
      expect(errors).toEqual([])
    } finally {
      await browser.close()
    }
  } finally {
    await server.stop(true)
  }
}

test("packed CLI builds and hydrates native registry source in SvelteKit and Astro", async () => {
  const directory = mkdtempSync(join(tmpdir(), "yopem-svelte-native-"))
  const archive = join(directory, "cli.tgz")
  const logs: string[] = []
  rmSync(results, { recursive: true, force: true })
  const server = serveFiles(registry, logs)

  try {
    for (const name of ["base", "checkbox", "dialog", "login-01", "team-05"]) {
      const path = join(registry, "r/ark-ui-svelte", `${name}.json`)
      expect(
        await Bun.file(path).exists(),
        `Missing ${path}. Run bun run registry:build first.`,
      ).toBe(true)
    }

    await run(
      logs,
      join(root, "packages/cli"),
      "bun",
      "pm",
      "pack",
      "--filename",
      archive,
    )

    for (const framework of ["sveltekit", "astro"] as const) {
      const project = join(directory, framework)
      const shared = createApp(project, framework)
      const kit = framework === "sveltekit"
      const manager = kit ? "bun" : "npm"
      await run(logs, project, manager, kit ? "add" : "install", "-D", archive)
      const cli = ["node", "node_modules/@yopem-ui/cli/dist/cli.js"]
      const source = ["--registry", new URL("/r", server.url).href]
      await run(
        logs,
        project,
        ...cli,
        "init",
        "--provider",
        "ark-ui-svelte",
        "--framework",
        framework,
        "--ui",
        "packages/ui",
        ...source,
      )

      for (const name of ["checkbox", "dialog", "login-01", "team-05"]) {
        await run(
          logs,
          project,
          ...cli,
          "add",
          name,
          "--cwd",
          "packages/ui",
          ...source,
        )
      }

      for (const path of [
        "src/css/tokens.css",
        "src/widgets/checkbox/index.ts",
        "src/widgets/dialog/index.ts",
        "src/sections/blocks/login-01.svelte",
      ]) {
        expect(
          await Bun.file(join(shared, path)).exists(),
          `${framework}: ${path}`,
        ).toBe(true)
      }

      const lockfile = await Bun.file(
        join(project, kit ? "bun.lock" : "package-lock.json"),
      ).text()

      expect(lockfile).toContain('"@ark-ui/svelte"')
      expect(lockfile).toContain('"@lucide/svelte"')
      expect(lockfile).not.toContain("lucide-svelte")
      expect(lockfile).not.toMatch(
        /"(?:[^"\s]*\/node_modules\/|node_modules\/)?(?:react(?:-dom)?|@astrojs\/react|@ark-ui\/react|@base-ui\/react|@stylexjs\/[^"\s]+)"\s*:/,
      )
      logs.push(
        `${framework}: native dependencies and shared CSS, UI and block paths verified; no React or StyleX in lockfile`,
      )
      await run(logs, project, manager, "run", "build")
      await checkBrowser(join(project, kit ? "build" : "dist"), framework, logs)
      rmSync(project, { recursive: true, force: true })
    }
  } finally {
    await server.stop(true)
    saveLogs("svelte-native", logs)
    rmSync(directory, { recursive: true, force: true })
  }
}, 900_000)
