import { createFileRoute } from "@tanstack/react-router"

import { ComponentsPage, catalogHead } from "@/catalog/components-page"

export const Route = createFileRoute("/components/ark-ui/")({
  head: () => catalogHead("ark-ui"),
  component: ArkComponentsPage,
})

function ArkComponentsPage() {
  return <ComponentsPage provider="ark-ui" />
}
