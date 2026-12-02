import type { ComponentProvider } from "@/catalog/provider"

import { getCatalog } from "@/catalog/components"

export function catalogPaths(provider: ComponentProvider) {
  return getCatalog(provider).map(({ slug }) => ({ params: { name: slug } }))
}
