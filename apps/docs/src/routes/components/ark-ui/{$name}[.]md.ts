import { createFileRoute } from "@tanstack/react-router"

import { getCatalogItem } from "@/catalog/components"
import { getDocumentation } from "@/catalog/docs.functions"
import { createComponentText, markdownResponse } from "@/lib/plain-text"

export const Route = createFileRoute("/components/ark-ui/{$name}.md")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const item = getCatalogItem(params.name, "ark-ui")

        if (!item) return markdownResponse("Page not found\n", 404)

        const data = await getDocumentation({
          data: params.name,
          provider: "ark-ui",
        })

        return markdownResponse(createComponentText(item.title, data))
      },
    },
  },
})
