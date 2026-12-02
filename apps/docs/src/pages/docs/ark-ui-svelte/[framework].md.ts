import type { APIRoute, GetStaticPaths } from "astro"

import { svelteSetupPages } from "@/catalog/svelte-catalog"
import { markdownResponse } from "@/lib/plain-text"
import { createSvelteSetupText } from "@/lib/svelte-text"

export const getStaticPaths = (() =>
  svelteSetupPages.map(({ name }) => ({
    params: { framework: name },
  }))) satisfies GetStaticPaths

export const GET: APIRoute = ({ params }) => {
  const guide = svelteSetupPages.find(({ name }) => name === params.framework)

  return guide
    ? markdownResponse(createSvelteSetupText(guide))
    : markdownResponse("Page not found\n", 404)
}
