import { expect, test } from "bun:test"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"

const checker = resolve(import.meta.dirname, "../../scripts/check-names.ts")

test("check names in a Git checkout, including new paths", () => {
  const cwd = mkdtempSync(join(tmpdir(), "yopem-check-names-"))

  function put(path: string, contents = "") {
    mkdirSync(dirname(join(cwd, path)), { recursive: true })
    writeFileSync(join(cwd, path), contents)
  }

  function check() {
    return Bun.spawnSync([process.execPath, checker], { cwd })
  }

  try {
    expect(Bun.spawnSync(["git", "init", "-q"], { cwd }).exitCode).toBe(0)
    put(".gitignore", "ignored/\n")

    for (const path of [
      "ignored/Generated.svelte",
      "apps/docs/src/pages/components/[...item-name].astro",
      "src/site-header.svelte",
      ".github/ISSUE_TEMPLATE/bug.yml",
      "skills/test-skill/SKILL.md",
      "README.md",
    ])
      put(path)
    expect(check().exitCode).toBe(0)
    put("src/MyFolder/layout.astro")
    expect(
      Bun.spawnSync(["git", "add", "src/MyFolder/layout.astro"], { cwd })
        .exitCode,
    ).toBe(0)

    for (const path of [
      "src/Bad.svelte",
      "src/Page.astro",
      "src/extra_name.ts",
      "src/SKILL.md",
      "src/[name].astro",
    ])
      put(path)
    const result = check()
    expect(result.exitCode).toBe(1)
    const report = result.stderr.toString()

    for (const path of [
      "src/MyFolder/layout.astro",
      "src/Bad.svelte",
      "src/Page.astro",
      "src/extra_name.ts",
      "src/SKILL.md",
      "src/[name].astro",
    ])
      expect(report).toContain(path)
    expect(report).not.toContain("Generated.svelte")
  } finally {
    rmSync(cwd, { recursive: true, force: true })
  }
})
