import { HStack } from "@registry/components/ui/hstack"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Link } from "@tanstack/react-router"

import type { ComponentProvider } from "./provider"

import { docsStyles } from "./docs-styles"
import { componentPath } from "./provider"

const styles = stylex.create({
  providers: { marginBlock: "1rem" },
  current: { color: tokens["--foreground"], fontWeight: 600 },
})

const providers = [
  { id: "base-ui", label: "Base UI" },
  { id: "ark-ui", label: "Ark UI" },
] as const

const activeOptions = { exact: true }

export function ProviderNavigation({
  name,
  provider,
}: {
  name?: string
  provider: ComponentProvider
}) {
  const path = name ? `/components/${name}` : "/components"

  return (
    <Box
      render={<nav />}
      aria-label="Component provider"
      xstyle={styles.providers}
    >
      <HStack>
        {providers.map(({ id, label }) => (
          <Link
            key={id}
            to={componentPath(path, id)}
            activeOptions={activeOptions}
            aria-current={provider === id ? "page" : undefined}
            {...stylex.props(
              docsStyles.link,
              provider === id && styles.current,
            )}
          >
            {label}
          </Link>
        ))}
      </HStack>
    </Box>
  )
}
