import { blockItems } from "@registry/items/blocks"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { Suspense } from "react"

import { getCatalogItem } from "@/catalog/components"
import { createSeo } from "@/lib/seo"

export const Route = createFileRoute("/blocks/$name")({
  loader: ({ params }) => {
    const item = blockItems.find(({ name }) => name === params.name)

    if (!item) throw notFound()

    return { name: item.name, description: item.description }
  },
  head: ({ loaderData }) =>
    loaderData
      ? createSeo({
          title: `${loaderData.name} · Yopem UI`,
          description: loaderData.description,
          path: `/blocks/${loaderData.name}`,
        })
      : {},
  component: BlockPreview,
})

function BlockPreview() {
  const { name } = Route.useLoaderData()
  const Preview = getCatalogItem(name)?.preview?.component

  if (!Preview) throw notFound()

  return (
    <Box render={<main aria-label={`${name} preview`} />}>
      <Suspense fallback={null}>
        <Preview />
      </Suspense>
    </Box>
  )
}
