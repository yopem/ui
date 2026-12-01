import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FooterIdentity, FooterLink } from "./footer-shared"

import {
  FooterAnchor,
  FooterBrand,
  FooterCopyright,
  FooterFrame,
  FooterLinks,
  footerResources,
  footerStyles,
} from "./footer-shared"

const defaultLinks = [footerResources.source, footerResources.releases]

const styles = stylex.create({
  intro: { gap: tokens["--spacing"] },
  action: {
    backgroundColor: tokens["--primary"],
    color: tokens["--primary-foreground"],
    borderRadius: tokens["--radius"],
    fontWeight: 600,
    padding: `calc(${tokens["--spacing"]} * 3) calc(${tokens["--spacing"]} * 4)`,
    textDecorationColor: tokens["--primary-foreground"],
  },
})

export function Footer04({
  brand,
  homeHref,
  heading = "Find your next component",
  description = "Browse examples and copy the source into your project.",
  action = footerResources.components,
  links = defaultLinks,
}: FooterIdentity & {
  heading?: string
  description?: string
  action?: FooterLink | null
  links?: readonly FooterLink[]
} = {}) {
  return (
    <FooterFrame>
      <Stack>
        <Flex xstyle={[footerStyles.row, footerStyles.panel]}>
          <Stack xstyle={styles.intro}>
            <h2 {...stylex.props(footerStyles.heading)}>{heading}</h2>
            <Text xstyle={footerStyles.note}>{description}</Text>
          </Stack>
          {action ? (
            <FooterAnchor link={action} xstyle={styles.action} />
          ) : null}
        </Flex>
        <Flex xstyle={footerStyles.row}>
          <FooterBrand brand={brand} homeHref={homeHref} />
          <FooterLinks label="Footer" links={links} inline />
          <FooterCopyright brand={brand} />
        </Flex>
      </Stack>
    </FooterFrame>
  )
}
