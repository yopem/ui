import { createFileRoute } from "@tanstack/react-router"

import { ComponentsPage, catalogHead } from "@/catalog/components-page"

export const Route = createFileRoute("/components/")({
  head: () => catalogHead("base-ui"),
  component: BaseComponentsPage,
})

function BaseComponentsPage() {
  return <ComponentsPage provider="base-ui" />
}
