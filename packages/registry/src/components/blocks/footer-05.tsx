import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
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
    title: "Explore",
    links: [footerResources.overview, footerResources.components],
  },
  {
    title: "Follow the project",
    links: [footerResources.releases, footerResources.source],
  },
  {
    title: "Get help",
    links: [footerResources.issues, footerResources.accessibility],
  },
]

const styles = stylex.create({
  layout: { gap: `calc(${tokens["--spacing"]} * 8)` },
  signature: { alignItems: "start" },
  wordmark: {
    fontSize: "clamp(2rem, 11cqi, 8rem)",
    fontWeight: 600,
    letterSpacing: "-0.065em",
    lineHeight: 1,
  },
})

export function Footer05({
  brand,
  homeHref,
  groups = defaultGroups,
}: FooterIdentity & { groups?: readonly FooterGroup[] } = {}) {
  return (
    <FooterFrame>
      <Stack xstyle={styles.layout}>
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
        <Stack xstyle={[footerStyles.divided, styles.signature]}>
          <FooterBrand
            brand={brand}
            homeHref={homeHref}
            xstyle={styles.wordmark}
          />
          <FooterCopyright brand={brand} />
        </Stack>
      </Stack>
    </FooterFrame>
  )
}
