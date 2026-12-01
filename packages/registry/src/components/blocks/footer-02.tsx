import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FooterIdentity, FooterLink } from "./footer-shared"

import {
  FooterBrand,
  FooterCopyright,
  FooterFrame,
  FooterLinks,
  footerResources,
  footerStyles,
} from "./footer-shared"

const defaultLinks = [
  footerResources.overview,
  footerResources.components,
  footerResources.source,
]

const styles = stylex.create({
  stack: {
    alignItems: "center",
    paddingBlock: `calc(${tokens["--spacing"]} * 6)`,
    textAlign: "center",
  },
  links: { justifyContent: "center" },
  description: { maxInlineSize: "32ch" },
})

export function Footer02({
  brand,
  homeHref,
  description = "Tools for building clear, accessible interfaces.",
  links = defaultLinks,
}: FooterIdentity & {
  description?: string
  links?: readonly FooterLink[]
} = {}) {
  return (
    <FooterFrame>
      <Stack xstyle={styles.stack}>
        <FooterBrand brand={brand} homeHref={homeHref} />
        <Text xstyle={[footerStyles.note, styles.description]}>
          {description}
        </Text>
        <FooterLinks
          label="Footer"
          links={links}
          inline
          xstyle={styles.links}
        />
        <FooterCopyright brand={brand} />
      </Stack>
    </FooterFrame>
  )
}
