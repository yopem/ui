import type { APIRoute } from "astro"

import { blockItems } from "@registry/items/blocks"

import { catalog } from "@/catalog/components"
import { guidePages } from "@/catalog/docs-data"
import { componentPath } from "@/catalog/provider"
import {
  svelteCatalog,
  svelteCatalogPath,
  svelteSetupPages,
} from "@/catalog/svelte-catalog"
import { createSitemap } from "@/lib/seo"

export const GET: APIRoute = () =>
  new Response(
    createSitemap([
      "/blocks",
      ...blockItems.map(({ name }) => `/blocks/${name}`),
      ...guidePages.map((page) => page.url),
      ...svelteSetupPages.map(({ url }) => url),
      ...(svelteCatalog.length
        ? [
            svelteCatalogPath,
            ...svelteCatalog.map(({ name }) => `${svelteCatalogPath}/${name}`),
          ]
        : []),
      ...[
        "/components",
        ...catalog.map(({ slug }) => `/components/${slug}`),
      ].flatMap((path) => [path, componentPath(path, "ark-ui")]),
    ]),
    {
      headers: {
        "Cache-Control": "public, max-age=3600",
        "Content-Type": "application/xml; charset=utf-8",
      },
    },
  )
