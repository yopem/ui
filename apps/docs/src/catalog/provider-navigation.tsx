import { HStack } from "@registry/components/ui/hstack"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { DocsProvider } from "./provider"

import { getCatalogItem } from "./components"
import { docsStyles } from "./docs-styles"
import { componentPath } from "./provider"
import { svelteCatalog } from "./svelte-catalog"

const styles = stylex.create({
  providers: { marginBlock: "1rem" },
  current: { color: tokens["--foreground"], fontWeight: 600 },
})

const providers = [
  { id: "base-ui", label: "Base UI" },
  { id: "ark-ui", label: "Ark UI" },
  ...(svelteCatalog.length
    ? [{ id: "ark-ui-svelte", label: "Ark UI Svelte" } as const]
    : []),
] as const

export function ProviderNavigation({
  name,
  provider,
}: {
  name?: string
  provider: DocsProvider
}) {
  return (
    <Box
      render={<nav />}
      aria-label="Component provider"
      xstyle={styles.providers}
    >
      <HStack>
        {providers.map(({ id, label }) => {
          const sameItem =
            name &&
            (id === "ark-ui-svelte"
              ? svelteCatalog.some((item) => item.name === name)
              : provider !== "ark-ui-svelte" || getCatalogItem(name, id))

          return (
            <a
              key={id}
              href={componentPath(
                sameItem ? `/components/${name}` : "/components",
                id,
              )}
              aria-current={provider === id ? "page" : undefined}
              {...stylex.props(
                docsStyles.link,
                provider === id && styles.current,
              )}
            >
              {label}
            </a>
          )
        })}
      </HStack>
    </Box>
  )
}
