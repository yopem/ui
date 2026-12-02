import type { APIRoute } from "astro"

import { guidePages } from "@/catalog/docs-data"
import { getGuideSource } from "@/catalog/guide-sources"
import { createGuideText, markdownResponse } from "@/lib/plain-text"

export const GET: APIRoute = () => {
  const page = guidePages.find((entry) => entry.url === "/")
  const source = getGuideSource("introduction")

  return page && source
    ? markdownResponse(createGuideText({ title: page.title, content: source }))
    : markdownResponse("Page not found\n", 404)
}
