import { blockItems } from "@registry/items/blocks"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import {
  createFileRoute,
  lazyRouteComponent,
  notFound,
} from "@tanstack/react-router"
import { Suspense } from "react"

import { getCatalogItem } from "@/catalog/components"
import { createSeo } from "@/lib/seo"

const ActionsPreview = lazyRouteComponent(
  () => import("@/catalog/sidebar-overlay-previews"),
  "ActionsPreview",
)

const SettingsPreview = lazyRouteComponent(
  () => import("@/catalog/sidebar-overlay-previews"),
  "SettingsPreview",
)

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

const styles = stylex.create({
  authPage: {
    display: "grid",
    alignContent: "center",
    minBlockSize: "100dvh",
    backgroundColor: tokens["--muted"],
  },
})

function BlockPreview() {
  const { name } = Route.useLoaderData()

  const Preview =
    name === "sidebar-13"
      ? SettingsPreview
      : name === "sidebar-10"
        ? ActionsPreview
        : getCatalogItem(name)?.preview?.component

  if (!Preview) throw notFound()

  return (
    <Box
      render={<main aria-label={`${name} preview`} />}
      xstyle={!name.startsWith("sidebar-") && styles.authPage}
    >
      <Suspense fallback={null}>
        <Preview />
      </Suspense>
    </Box>
  )
}
