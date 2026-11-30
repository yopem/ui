import { createFileRoute } from "@tanstack/react-router"

import { catalog } from "@/catalog/components"
import { guidePages } from "@/catalog/docs-data"
import { arkCatalogPath, componentPath } from "@/catalog/provider"
import { createSitemap } from "@/lib/seo"

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          createSitemap([
            "/components",
            arkCatalogPath,
            ...guidePages.map((page) => page.url),
            ...catalog.flatMap(({ slug }) => [
              `/components/${slug}`,
              componentPath(`/components/${slug}`, "ark-ui"),
            ]),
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
