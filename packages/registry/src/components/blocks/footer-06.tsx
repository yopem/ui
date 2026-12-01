import { Flex } from "@registry/components/ui/flex"
import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FooterGroup, FooterIdentity, FooterLink } from "./footer-shared"

import {
  FooterAnchor,
  FooterBrand,
  FooterCopyright,
  FooterFrame,
  FooterLinks,
  footerResources,
  footerStyles,
} from "./footer-shared"

const defaultGroups = [
  {
    title: "Browse",
    links: [footerResources.overview, footerResources.components],
  },
  {
    title: "Follow updates",
    links: [footerResources.source, footerResources.releases],
  },
]

const styles = stylex.create({
  layout: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@container acme-footer (min-width: 40rem)":
        "minmax(0, 3fr) minmax(0, 2fr)",
    },
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 8)`,
  },
  panel: { alignItems: "start", gap: `calc(${tokens["--spacing"]} * 2)` },
  frame: { gap: `calc(${tokens["--spacing"]} * 8)` },
})

export function Footer06({
  brand,
  homeHref,
  groups = defaultGroups,
  supportHeading = "Need help?",
  supportDescription = "Tell the maintainers what went wrong.",
  supportLink = footerResources.issues,
}: FooterIdentity & {
  groups?: readonly FooterGroup[]
  supportHeading?: string
  supportDescription?: string
  supportLink?: FooterLink | null
} = {}) {
  return (
    <FooterFrame>
      <Stack xstyle={styles.frame}>
        <Grid xstyle={styles.layout}>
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
          <Stack xstyle={[footerStyles.panel, styles.panel]}>
            <h2 {...stylex.props(footerStyles.heading)}>{supportHeading}</h2>
            <Text xstyle={footerStyles.note}>{supportDescription}</Text>
            {supportLink ? <FooterAnchor link={supportLink} /> : null}
          </Stack>
        </Grid>
        <Flex xstyle={[footerStyles.divided, footerStyles.row]}>
          <FooterBrand brand={brand} homeHref={homeHref} />
          <FooterCopyright brand={brand} />
        </Flex>
      </Stack>
    </FooterFrame>
  )
}
