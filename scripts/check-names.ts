import { execFileSync } from "node:child_process"

const standard = /^\.?[a-z0-9]+(?:[-.][a-z0-9]+)*$/

const reservedPaths = new Set([
  ".github/ISSUE_TEMPLATE",
  ".github/pull_request_template.md",
  "apps/docs/public/_headers",
  "apps/docs/public/_redirects",
])

const documentNames = new Set([
  "AGENTS.md",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "LICENSE",
  "LICENSE.md",
  "README.md",
])

function validPath(path: string) {
  const parts = path.split("/")

  return parts.every((name, index) => {
    if (standard.test(name)) return true
    const prefix = parts.slice(0, index + 1).join("/")

    if (reservedPaths.has(prefix)) return true
    const leaf = index === parts.length - 1

    if (leaf && documentNames.has(name)) return true

    if (leaf && /^skills\/[^/]+\/SKILL\.md$/.test(prefix)) return true

    if (!prefix.startsWith("apps/docs/src/pages/")) return false

    if (!leaf && name.startsWith("_"))
      return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name.slice(1))

    return (
      leaf &&
      /^\[(?:\.\.\.)?[a-z0-9]+(?:-[a-z0-9]+)*\](?:\.[a-z0-9]+)+$/.test(name)
    )
  })
}

const paths = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
  { encoding: "utf8" },
)
  .split("\0")
  .filter(Boolean)

const invalid = paths.filter((path) => !validPath(path))

if (invalid.length) {
  console.error(
    `Use lowercase kebab-case for files and folders:\n${invalid.join("\n")}`,
  )
  process.exitCode = 1
}
