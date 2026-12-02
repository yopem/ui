import type { APIRoute, GetStaticPaths } from "astro"

import { svelteCatalog } from "@/catalog/svelte-catalog"
import { markdownResponse } from "@/lib/plain-text"
import { createSvelteComponentText } from "@/lib/svelte-text"

export const getStaticPaths = (() =>
  svelteCatalog.map(({ name }) => ({
    params: { name },
  }))) satisfies GetStaticPaths

export const GET: APIRoute = ({ params }) => {
  const item = svelteCatalog.find(({ name }) => name === params.name)

  return item
    ? markdownResponse(createSvelteComponentText(item))
    : markdownResponse("Page not found\n", 404)
}
