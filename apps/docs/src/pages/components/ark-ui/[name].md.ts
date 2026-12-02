import type { APIRoute, GetStaticPaths } from "astro"

import { getCatalogItem } from "@/catalog/components"
import { getDocumentation } from "@/catalog/docs.functions"
import { createComponentText, markdownResponse } from "@/lib/plain-text"
import { catalogPaths } from "@/pages/_lib/catalog-paths"

export const getStaticPaths = (() =>
  catalogPaths("ark-ui")) satisfies GetStaticPaths

export const GET: APIRoute = async ({ params }) => {
  const item = params.name && getCatalogItem(params.name, "ark-ui")

  if (!params.name || !item) return markdownResponse("Page not found\n", 404)

  const data = await getDocumentation({
    data: params.name,
    provider: "ark-ui",
  })

  return markdownResponse(createComponentText(item.title, data))
}
