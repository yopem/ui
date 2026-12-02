import { childEnvironment } from "@tests/env"
import { expect } from "bun:test"
import { mkdirSync, readdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const root = resolve(import.meta.dirname, "../..")

const results = join(root, "test-results/cli")

export async function run(logs: string[], cwd: string, ...args: string[]) {
  const child = Bun.spawn(args, {
    cwd,
    stdout: "pipe",
    stderr: "pipe",
    timeout: 120_000,
    env: { ...childEnvironment, NEXT_TELEMETRY_DISABLED: "1" },
  })

  const [status, stdout, stderr] = await Promise.all([
    child.exited,
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
  ])

  const output = `${stdout}${stderr}`
  logs.push(`${cwd}\n${args.join(" ")}\nexit: ${status}\n${output}`)
  expect(status, output).toBe(0)

  return output
}

export async function packPublicCli(logs: string[], directory: string) {
  for (const name of ["cli", "oxlint-plugin"]) {
    await run(
      logs,
      join(root, "packages", name),
      "bun",
      "pm",
      "pack",
      "--destination",
      directory,
    )
  }

  return readdirSync(directory)
    .filter((name) => name.endsWith(".tgz"))
    .map((name) => join(directory, name))
}

export function saveLogs(name: string, logs: string[]) {
  mkdirSync(results, { recursive: true })
  writeFileSync(join(results, `${name}.log`), logs.join("\n\n"))
}

export function writeViteApp(project: string, source: string) {
  mkdirSync(join(project, "src"), { recursive: true })
  writeFileSync(
    join(project, "package.json"),
    JSON.stringify({
      name: "yopem-public-cli-test",
      private: true,
      type: "module",
      dependencies: {
        vite: "^8.3.1",
        react: "^19.3.0",
        "react-dom": "^19.3.0",
      },
      scripts: { lint: "oxlint lint src", build: "vite build" },
    }),
  )
  writeFileSync(
    join(project, "tsconfig.json"),
    JSON.stringify({ compilerOptions: { strict: true, jsx: "react-jsx" } }),
  )
  writeFileSync(
    join(project, "vite.config.ts"),
    'export default { plugins: [], resolve: { alias: { "@": "./src" } } }',
  )
  writeFileSync(
    join(project, "index.html"),
    '<!doctype html><html lang="en"><head><title>Build smoke</title></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>',
  )
  writeFileSync(join(project, "src/main.tsx"), source)
}
