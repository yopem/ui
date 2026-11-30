import { blockItems } from "@registry/items/blocks"
import { createFileRoute } from "@tanstack/react-router"

import { catalog } from "@/catalog/components"
import { guidePages } from "@/catalog/docs-data"
import { componentPath } from "@/catalog/provider"
import { createSitemap } from "@/lib/seo"

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          createSitemap([
            "/blocks",
            ...blockItems.map(({ name }) => `/blocks/${name}`),
            ...guidePages.map((page) => page.url),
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
        ),
    },
  },
})
