import { Flex } from "@registry/components/ui/flex"
import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FooterGroup, FooterIdentity, FooterLink } from "./footer-shared"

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
    title: "Library",
    links: [footerResources.overview, footerResources.components],
  },
  {
    title: "Reference",
    links: [footerResources.stylex, footerResources.accessibility],
  },
]

const defaultUtilityLinks = [
  footerResources.source,
  footerResources.issues,
  footerResources.releases,
]

const styles = stylex.create({
  layout: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@container acme-footer (min-width: 40rem)":
        "minmax(0, 3fr) minmax(0, 1fr)",
    },
    gap: `calc(${tokens["--spacing"]} * 6)`,
  },
  index: {
    minInlineSize: 0,
    justifyContent: "space-between",
    gap: `calc(${tokens["--spacing"]} * 6)`,
  },
})

export function Footer09({
  brand,
  homeHref,
  groups = defaultGroups,
  utilityLinks = defaultUtilityLinks,
}: FooterIdentity & {
  groups?: readonly FooterGroup[]
  utilityLinks?: readonly FooterLink[]
} = {}) {
  return (
    <FooterFrame>
      <Grid xstyle={styles.layout}>
        <Stack xstyle={styles.index}>
          <h2 {...stylex.props(footerStyles.heading)}>Documentation index</h2>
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
        </Stack>
        <Stack xstyle={footerStyles.panel}>
          <Flex>
            <FooterBrand brand={brand} homeHref={homeHref} />
          </Flex>
          <FooterLinks label="Project utilities" links={utilityLinks} />
          <FooterCopyright brand={brand} />
        </Stack>
      </Grid>
    </FooterFrame>
  )
}
