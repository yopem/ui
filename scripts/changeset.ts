import { execFileSync } from "node:child_process"
import { writeFileSync } from "node:fs"
import { z } from "zod"

import { gitHookEnvironment } from "./env"

const env = gitHookEnvironment()

delete env.GIT_INDEX_FILE

function git(...args: string[]) {
  return execFileSync("git", args, { encoding: "utf8", env })
}

function createChangeset() {
  const commit = git("rev-parse", "HEAD").trim()
  const message = git("show", "-s", "--format=%B", commit).trim()
  const header = /^(\w+)(?:\([^\r\n]+\))?(!)?: .+/.exec(message.split("\n")[0])

  if (!header) return
  const breaking = header[2] || /^BREAKING[ -]CHANGE: /m.test(message)

  const bump =
    breaking || header[1] === "feat"
      ? "minor"
      : header[1] === "fix"
        ? "patch"
        : null

  if (!bump) return

  const files = git(
    "diff-tree",
    "--root",
    "--no-commit-id",
    "--name-only",
    "-r",
    "-z",
    commit,
  )
    .split("\0")
    .filter(Boolean)

  const manual = git(
    "diff-tree",
    "--root",
    "--no-commit-id",
    "--diff-filter=AM",
    "--name-only",
    "-r",
    "-z",
    commit,
  )
    .split("\0")
    .some(
      (file) =>
        file.startsWith(".changeset/") &&
        file.endsWith(".md") &&
        file !== ".changeset/README.md",
    )

  if (manual) return

  const manifests = new Set(
    git("ls-tree", "-r", "--name-only", "-z", commit, "--", "packages").split(
      "\0",
    ),
  )

  const directories = new Set(
    files.map((file) => /^packages\/[^/]+\//.exec(file)?.[0]).filter(Boolean),
  )

  const releases = []

  for (const directory of directories) {
    const manifest = `${directory}package.json`

    if (!manifests.has(manifest)) continue

    const pkg = z
      .object({ name: z.string().regex(/\S/), private: z.boolean().optional() })
      .parse(JSON.parse(git("show", `${commit}:${manifest}`)))

    if (pkg.private) continue
    releases.push(`${JSON.stringify(pkg.name)}: ${bump}`)
  }

  if (!releases.length) return
  const path = `.changeset/commit-${commit}.md`
  writeFileSync(
    path,
    `---\n${releases.sort().join("\n")}\n---\n\n${message}\n`,
    { flag: "wx" },
  )
  execFileSync("bun", ["--bun", "oxfmt", path], { stdio: "inherit" })
  git("add", "--", path)
  git(
    "commit",
    "--only",
    "-m",
    "ci(changesets): add commit release notes",
    "--",
    path,
  )
}

createChangeset()
