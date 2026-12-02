import { readFileSync } from "node:fs"
import { z } from "zod"

export function readJson<Schema extends z.ZodType>(
  schema: Schema,
  path: string,
) {
  return z.parse(schema, JSON.parse(readFileSync(path, "utf8")))
}

export const jsonObject = z.looseObject({})

export const uiManifestSchema = z.looseObject({
  files: jsonObject,
  paths: jsonObject.optional(),
  provenance: z
    .record(z.string(), z.looseObject({ items: jsonObject }))
    .optional(),
})

export const packageExportsSchema = z.looseObject({ exports: jsonObject })

export const packageDependenciesSchema = z.looseObject({
  dependencies: jsonObject,
  devDependencies: jsonObject.optional(),
})

export const lintConfigSchema = z.object({
  jsPlugins: z.array(z.unknown()),
  overrides: z.array(z.unknown()),
  rules: jsonObject,
})
