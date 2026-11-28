import { createFileRoute } from "@tanstack/react-router"

import {
  ComponentPage,
  MissingComponent,
  componentHead,
  loadComponent,
} from "@/catalog/component-page"

export const Route = createFileRoute("/components/ark-ui/$name")({
  loader: ({ params }) => loadComponent(params.name, "ark-ui"),
  head: ({ params }) => componentHead(params.name, "ark-ui"),
  component: ArkComponentPage,
  notFoundComponent: MissingComponent,
})

function ArkComponentPage() {
  return (
    <ComponentPage
      data={Route.useLoaderData()}
      name={Route.useParams().name}
      provider="ark-ui"
    />
  )
}
