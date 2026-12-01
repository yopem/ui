import { blockItems } from "@registry/items/blocks"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { useTheme } from "@registry/theme/theme-provider"
import * as stylex from "@stylexjs/stylex"
import {
  createFileRoute,
  lazyRouteComponent,
  notFound,
  useHydrated,
} from "@tanstack/react-router"
import { Suspense, useLayoutEffect } from "react"
import { z } from "zod"

import { getBlockPreview } from "@/catalog/components"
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

  const search = Route.useSearch()
  const { provider } = useHydrated() ? search : {}
  const { setTheme } = useTheme()

  useLayoutEffect(() => {
    if (window.parent === window || window.origin !== "null") return

    function onParentTheme(event: MessageEvent) {
      if (event.source !== window.parent || event.origin !== location.origin)
        return

      if (event.data === "yopem-preview-theme:light") setTheme("light")

      if (event.data === "yopem-preview-theme:dark") setTheme("dark")
    }

    window.addEventListener("message", onParentTheme)
    window.parent.postMessage("yopem-preview-ready", location.origin)

    return () => window.removeEventListener("message", onParentTheme)
  }, [setTheme])

  const Preview =
    !provider && name === "sidebar-13"
      ? SettingsPreview
      : !provider && name === "sidebar-10"
        ? ActionsPreview
        : getBlockPreview(name, provider)?.component

  if (!Preview) throw notFound()

  const footer = name.startsWith("footer-")

  const preview = (
    <Suspense fallback={null}>
      <Preview />
    </Suspense>
  )

  return (
    <>
      <Box
        render={<main aria-label={`${name} preview`} />}
        xstyle={/^(login|signup)-/.test(name) && styles.authPage}
      >
        {!/^(login|signup|sidebar)-/.test(name) && (
          <Heading
            render={<h1>{name} preview</h1>}
            xstyle={styles.visuallyHidden}
          />
        )}
        {!footer && preview}
      </Box>
      {footer && preview}
    </>
  )
}
