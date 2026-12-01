import { blockItems } from "@registry/items/blocks"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import * as stylex from "@stylexjs/stylex"
import {
  createFileRoute,
  lazyRouteComponent,
  notFound,
} from "@tanstack/react-router"
import { Suspense } from "react"
import { z } from "zod"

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
  validateSearch: z.object({
    provider: z.literal("ark-ui").optional().catch(undefined),
  }),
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
    minBlockSize: "100dvh",
  },
  visuallyHidden: {
    blockSize: 1,
    clipPath: "inset(50%)",
    inlineSize: 1,
    overflow: "hidden",
    position: "absolute",
    whiteSpace: "nowrap",
  },
})

function BlockPreview() {
  const { name } = Route.useLoaderData()

  const { provider } = Route.useSearch()

  const Preview =
    !provider && name === "sidebar-13"
      ? SettingsPreview
      : !provider && name === "sidebar-10"
        ? ActionsPreview
        : getCatalogItem(name, provider)?.preview?.component

  if (!Preview) throw notFound()

  return (
    <Box
      render={<main aria-label={`${name} preview`} />}
      xstyle={/^(login|signup)-/.test(name) && styles.authPage}
    >
      {name.startsWith("header-") && (
        <Heading
          render={<h1>{name} preview</h1>}
          xstyle={styles.visuallyHidden}
        />
      )}
      <Suspense fallback={null}>
        <Preview />
      </Suspense>
    </Box>
  )
}
