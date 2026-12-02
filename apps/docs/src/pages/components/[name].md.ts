import type { APIRoute, GetStaticPaths } from "astro"

import { getCatalogItem } from "@/catalog/components"
import { getDocumentation } from "@/catalog/docs.functions"
import { svelteCatalog } from "@/catalog/svelte-catalog"
import { createComponentText, markdownResponse } from "@/lib/plain-text"
import { createSvelteCatalogText } from "@/lib/svelte-text"
import { catalogPaths } from "@/pages/_lib/catalog-paths"

export const getStaticPaths = (() => [
  ...catalogPaths("base-ui"),
  ...(svelteCatalog.length ? [{ params: { name: "ark-ui-svelte" } }] : []),
]) satisfies GetStaticPaths

export const GET: APIRoute = async ({ params }) => {
  if (params.name === "ark-ui-svelte" && svelteCatalog.length)
    return markdownResponse(createSvelteCatalogText())

  const item = params.name && getCatalogItem(params.name)

  if (!params.name || !item) return markdownResponse("Page not found\n", 404)
  const data = await getDocumentation({ data: params.name })

  return markdownResponse(createComponentText(item.title, data))
}
