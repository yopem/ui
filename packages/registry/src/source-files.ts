/** Import aliases used in the copyable source files served by the registry. */
export const sourceImportReplacements = [
  ["@registry/ark/components/ui/", "@/components/ui/"],
  ["@registry/ark-preview-generated/", "@/components/ui/"],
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
