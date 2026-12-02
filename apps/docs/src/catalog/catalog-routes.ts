import type { FunctionComponent } from "react"

import type { ComponentProvider } from "./provider"

import { createCatalogPreview, getCatalogItem } from "./components"
import { getDocumentation } from "./docs.functions"
import { messageExampleDetails } from "./message-example-details"
import { recordToolbarExample } from "./toolbar-example-details"

const exampleModules = import.meta.glob<{ Preview: FunctionComponent }>([
  "./previews/provider-shared/message-examples/*.tsx",
  "./previews/ark-ui/toolbar-examples/*.tsx",
])

const arkSharedExamples = import.meta.glob<{ Preview: FunctionComponent }>(
  "./previews/provider-shared/message-examples/*.tsx",
  { query: "?ark-preview" },
)

const exampleDetails = [...messageExampleDetails, recordToolbarExample]

const examplePreviews = new Map(
  [
    ...Object.entries(exampleModules).map(
      ([path, load]) =>
        [path.replace("/provider-shared/", "/base-ui/"), load] as const,
    ),
    ...Object.entries(arkSharedExamples).map(
      ([path, load]) =>
        [path.replace("/provider-shared/", "/ark-ui/"), load] as const,
    ),
  ].flatMap(([path, load]) => {
    const example = exampleDetails.find(({ id }) => path.endsWith(`/${id}.tsx`))

    return example
      ? [[path, createCatalogPreview(load, example.title)] as const]
      : []
  }),
)

export function getExamplePreview(
  name: string,
  id: string,
  provider: ComponentProvider,
) {
  const preview = examplePreviews.get(
    `./previews/${provider}/${name}-examples/${id}.tsx`,
  )

  if (!preview) throw new Error(`Missing live example: ${id}`)

  return preview
}

export async function loadComponent(name: string, provider: ComponentProvider) {
  const item = getCatalogItem(name, provider)

  if (!item) return null

  const [documentation] = await Promise.all([
    getDocumentation({ data: name, provider }),
    item.preview?.component.preload(),
  ])

  await Promise.all(
    documentation.examples.map(({ id }) =>
      getExamplePreview(name, id, provider).component.preload(),
    ),
  )

  return documentation
}
