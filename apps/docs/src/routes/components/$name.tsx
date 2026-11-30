import { createFileRoute } from "@tanstack/react-router"

import { componentHead, loadComponent } from "@/catalog/catalog-routes"
import { ComponentPage, MissingComponent } from "@/catalog/component-page"

export const Route = createFileRoute("/components/$name")({
  loader: ({ params }) => loadComponent(params.name, "base-ui"),
  head: ({ params }) => componentHead(params.name, "base-ui"),
  component: BaseComponentPage,
  notFoundComponent: MissingComponent,
})

function BaseComponentPage() {
  return (
    <ComponentPage
      data={Route.useLoaderData()}
      name={Route.useParams().name}
      provider="base-ui"
    />
  )
}
