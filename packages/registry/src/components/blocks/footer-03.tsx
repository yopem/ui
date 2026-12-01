import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FooterGroup, FooterIdentity } from "./footer-shared"

import {
  FooterBrand,
  FooterCopyright,
  FooterFrame,
  FooterLinks,
  footerResources,
  footerStyles,
} from "./footer-shared"

const defaultGroups = [
  {
    title: "Product",
    links: [footerResources.overview, footerResources.components],
  },
  {
    title: "Project",
    links: [footerResources.source, footerResources.releases],
  },
  {
    title: "Standards",
    links: [footerResources.accessibility, footerResources.stylex],
  },
]

const styles = stylex.create({
  layout: {
    alignItems: "start",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@container acme-footer (min-width: 42rem)":
        "minmax(0, 1fr) minmax(0, 2fr)",
    },
    gap: `calc(${tokens["--spacing"]} * 8)`,
  },
  intro: { alignItems: "start", maxInlineSize: "32ch" },
  footer: { marginBlockStart: `calc(${tokens["--spacing"]} * 8)` },
})

export function Footer03({
  brand,
  homeHref,
  description = "Build interfaces with components your team can own and adapt.",
  groups = defaultGroups,
}: FooterIdentity & {
  description?: string
  groups?: readonly FooterGroup[]
} = {}) {
  return (
    <FooterFrame>
      <Grid xstyle={styles.layout}>
        <Stack xstyle={styles.intro}>
          <FooterBrand brand={brand} homeHref={homeHref} />
          <Text xstyle={footerStyles.note}>{description}</Text>
        </Stack>
        <Grid xstyle={footerStyles.directory}>
          {groups.map(({ title, links }) => (
            <FooterLinks
              key={title}
              label={title}
              title={title}
              links={links}
            />
          ))}
        </Grid>
      </Grid>
      <Stack xstyle={[footerStyles.divided, styles.footer]}>
        <FooterCopyright brand={brand} />
      </Stack>
    </FooterFrame>
  )
}
