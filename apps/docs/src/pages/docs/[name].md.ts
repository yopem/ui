import type { APIRoute, GetStaticPaths } from "astro"

import { guidePages } from "@/catalog/docs-data"
import { getGuideSource } from "@/catalog/guide-sources"
import { createGuideText, markdownResponse } from "@/lib/plain-text"

export const getStaticPaths = (() =>
  guidePages
    .filter(({ url }) => url.startsWith("/docs/"))
    .map(({ url }) => ({
      params: { name: url.slice("/docs/".length) },
    }))) satisfies GetStaticPaths

export const GET: APIRoute = ({ params }) => {
  const page = guidePages.find((entry) => entry.url === `/docs/${params.name}`)

  const source = page && params.name && getGuideSource(params.name)

  return page && source
    ? markdownResponse(createGuideText({ title: page.title, content: source }))
    : markdownResponse("Page not found\n", 404)
}
