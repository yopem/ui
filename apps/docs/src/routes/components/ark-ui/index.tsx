import { createFileRoute } from "@tanstack/react-router"

import { catalogHead } from "@/catalog/catalog-routes"
import { ComponentsPage } from "@/catalog/components-page"

export const Route = createFileRoute("/components/ark-ui/")({
  head: () => catalogHead("ark-ui"),
  component: ArkComponentsPage,
})

function ArkComponentsPage() {
  return <ComponentsPage provider="ark-ui" />
}
