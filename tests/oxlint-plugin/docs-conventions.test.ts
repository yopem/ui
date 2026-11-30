import { expect, test } from "bun:test"
import { spawnSync } from "node:child_process"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const root = resolve(import.meta.dirname, "../..")

const oxlint = join(root, "node_modules/.bin/oxlint")

function lint(source: string) {
  return spawnSync(
    "bun",
    ["--bun", oxlint, "--threads=2", "--config", "oxlint.config.ts", source],
    { cwd: root, encoding: "utf8", timeout: 60_000 },
  )
}

test("docs lint applies styling rules to nested provider previews", () => {
  const directory = mkdtempSync(join(root, "apps/docs/src/lint-fixture-"))
  const previews = join(directory, "previews", "ark-ui")
  const source = join(previews, "preview.tsx")

  try {
    mkdirSync(previews, { recursive: true })
    writeFileSync(
      source,
      `
      import { Button } from "@registry/providers/ark-ui/components/ui/button"
      import * as stylex from "@stylexjs/stylex"

      const styles = stylex.create({ root: { padding: "1rem" } })

      export function Preview() {
        return <Button xstyle={styles.root}>Content</Button>
      }
    `,
    )

    const valid = lint(source)

    expect(
      valid.status,
      valid.error?.message ?? valid.stdout + valid.stderr,
    ).toBe(0)

    writeFileSync(
      source,
      `
      import { Button } from "@registry/providers/ark-ui/components/ui/button"
      import * as stylex from "@stylexjs/stylex"

      const styles = stylex.create({
        root: { backgroundColor: "#fff" },
        unused: { padding: "1rem" },
      })

      export function Preview() {
        return <div><Button className="custom" xstyle={styles.root}>Content</Button></div>
      }
    `,
    )

    const invalid = lint(source)

    expect(
      invalid.status,
      invalid.error?.message ?? invalid.stdout + invalid.stderr,
    ).toBe(1)
    const output = invalid.stdout + invalid.stderr
    expect(output).toContain("yopem-ui(prefer-layout-primitives)")
    expect(output).toContain("yopem-ui(no-raw-stylex-colors)")
    expect(output).toContain("yopem-ui(no-unused-stylex-styles)")
    expect(output).toContain("yopem-ui(enforce-styling-methods)")
  } finally {
    rmSync(directory, { force: true, recursive: true })
  }
}, 130_000)
