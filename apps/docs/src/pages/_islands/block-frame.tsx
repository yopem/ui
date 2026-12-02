import { Container } from "@registry/components/ui/container"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import { useTheme } from "@registry/theme/theme-provider"
import * as stylex from "@stylexjs/stylex"
import { Suspense, useLayoutEffect } from "react"

import { getBlockPreview } from "@/catalog/components"
import { DocsProviders } from "@/catalog/docs-providers"
import {
  ActionsPreview,
  SettingsPreview,
} from "@/catalog/sidebar-overlay-previews"
import { useBlockSearch } from "@/pages/_lib/block-search"

const styles = stylex.create({
  authPage: {
    display: "grid",
    minBlockSize: "100dvh",
  },
  sectionPage: {
    display: "grid",
    alignContent: "safe center",
    minBlockSize: "100dvh",
    paddingBlock: `calc(${tokens["--spacing"]} * 4)`,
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

function getPreviewLayout(name: string) {
  const [family] = name.split("-", 1)

  switch (family) {
    case "login":
    case "signup":
      return "auth"
    case "sidebar":
    case "header":
    case "footer":
      return family
    default:
      return "section"
  }
}

export function BlockPreview({ name }: { name: string }) {
  const search = useBlockSearch()

  const provider =
    search === null
      ? undefined
      : new URLSearchParams(search).get("provider") === "ark-ui"
        ? "ark-ui"
        : "base-ui"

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
    provider !== "ark-ui" && name === "sidebar-13"
      ? SettingsPreview
      : provider !== "ark-ui" && name === "sidebar-10"
        ? ActionsPreview
        : getBlockPreview(name, provider)?.component

  if (!Preview) throw new Error(`Missing block preview: ${name}`)

  const layout = getPreviewLayout(name)

  const preview = (
    <Suspense fallback={null}>
      <Preview />
    </Suspense>
  )

  return (
    <>
      <Box
        render={
          <main aria-label={`${name} preview`} data-provider={provider} />
        }
        xstyle={[
          layout === "auth" && styles.authPage,
          layout === "section" && styles.sectionPage,
        ]}
      >
        {layout !== "auth" && layout !== "sidebar" && (
          <Heading
            render={<h1>{name} preview</h1>}
            xstyle={styles.visuallyHidden}
          />
        )}
        {layout === "section" ? (
          <Container>{preview}</Container>
        ) : (
          layout !== "footer" && preview
        )}
      </Box>
      {layout === "footer" && preview}
    </>
  )
}

export function BlockFrame({ name }: { name: string }) {
  return (
    <DocsProviders>
      <BlockPreview name={name} />
    </DocsProviders>
  )
}
