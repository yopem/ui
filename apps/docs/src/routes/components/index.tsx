import { createFileRoute } from "@tanstack/react-router"

import { catalogHead } from "@/catalog/catalog-routes"
import { ComponentsPage } from "@/catalog/components-page"

export const Route = createFileRoute("/components/")({
  head: () => catalogHead("base-ui"),
  component: BaseComponentsPage,
})

function BaseComponentsPage() {
  return <ComponentsPage provider="base-ui" />
}
