import type { SourceFile } from "@registry/items/types"

type Provider = "base-ui" | "ark-ui"

export function getSourcePath(
  file: SourceFile,
  provider: Provider = "base-ui",
) {
  if (provider === "ark-ui" && file.arkPath) return file.arkPath

  return file.providerSpecific
    ? `providers/${provider}/${file.path}`
    : file.path
}

/** Import aliases used in the copyable source files served by the registry. */
export const sourceImportReplacements = [
  ["@registry/providers/base-ui/components/ui/", "@/components/ui/"],
  ["@registry/providers/ark-ui/components/ui/", "@/components/ui/"],
  ["@registry/ark-preview-generated/", "@/components/ui/"],
  ["@registry/components/icons/", "@/components/icons/"],
  ['"@registry/components/blocks/block-select"', '"./block-select"'],
  ["@registry/components/blocks/", "@/components/blocks/"],
  ["@registry/components/ui/", "@/components/ui/"],
  ["@registry/hooks/", "@/hooks/"],
  ["@registry/lib/", "@/lib/"],
  ["@registry/styles/", "@/styles/"],
  ["@registry/theme/", "@/theme/"],
] as const

export function rewriteImports(content: string) {
  return sourceImportReplacements.reduce(
    (result, [source, target]) => result.replaceAll(source, target),
    content,
  )
}
