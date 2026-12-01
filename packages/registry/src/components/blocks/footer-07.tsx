import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FooterIdentity, FooterLink } from "./footer-shared"

import {
  FooterBrand,
  FooterCopyright,
  FooterFrame,
  FooterLinks,
  footerResources,
} from "./footer-shared"

const defaultLinks = [
  {
    ...footerResources.components,
    description: "Find examples of each component.",
  },
  {
    ...footerResources.stylex,
    description: "Learn to compose styles with StyleX.",
  },
  {
    ...footerResources.accessibility,
    description: "Read the web accessibility standards.",
  },
  {
    ...footerResources.releases,
    description: "Check what changed in each release.",
  },
]

const styles = stylex.create({
  layout: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@container acme-footer (min-width: 44rem)":
        "minmax(0, 1fr) minmax(0, 3fr)",
    },
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 8)`,
  },
  identity: { alignItems: "start", gap: `calc(${tokens["--spacing"]} * 2)` },
  links: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 5)`,
  },
  link: { fontWeight: 600 },
})

export function Footer07({
  brand,
  homeHref,
  links = defaultLinks,
}: FooterIdentity & { links?: readonly FooterLink[] } = {}) {
  return (
    <FooterFrame>
      <Grid xstyle={styles.layout}>
        <Stack xstyle={styles.identity}>
          <FooterBrand brand={brand} homeHref={homeHref} />
          <FooterCopyright brand={brand} />
        </Stack>
        <FooterLinks
          label="Resources"
          title="Resources"
          links={links}
          xstyle={styles.links}
          linkXstyle={styles.link}
        />
      </Grid>
    </FooterFrame>
  )
}
