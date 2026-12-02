import { buildSvelteItems } from "@registry/svelte-registry"
import { mkdir, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"

const destination = process.argv[2]

if (!destination) throw new Error("Supply an installation directory.")

const files = new Map(
  (await buildSvelteItems("0.0.0")).flatMap(({ files }) =>
    files.map((file) => [file.target, file] as const),
  ),
)

for (const [target, { content }] of files) {
  if (!target?.startsWith("@/") || content === undefined)
    throw new Error(`Invalid Svelte install target: ${target}`)
  const path = join(destination, target.slice(2))
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, content)
}
