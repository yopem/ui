import { Flex } from "@registry/components/ui/flex"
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
  footerStyles,
} from "./footer-shared"

const defaultLinks = [
  footerResources.overview,
  footerResources.components,
  footerResources.issues,
]

const defaultLegalLinks = [
  {
    label: "GitHub Privacy",
    href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
  },
  {
    label: "GitHub Terms",
    href: "https://docs.github.com/en/site-policy/github-terms/github-terms-of-service",
  },
]

const styles = stylex.create({
  frame: { paddingBlockEnd: 0 },
  main: { paddingBlockEnd: `calc(${tokens["--spacing"]} * 4)` },
  legal: {
    backgroundColor: tokens["--muted"],
    borderBlockStart: `1px solid ${tokens["--border"]}`,
    marginInline: `calc(${tokens["--spacing"]} * -4)`,
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
    paddingInline: `calc(${tokens["--spacing"]} * 4)`,
    rowGap: tokens["--spacing"],
  },
})

export function Footer10({
  brand,
  homeHref,
  links = defaultLinks,
  legalLinks = defaultLegalLinks,
}: FooterIdentity & {
  links?: readonly FooterLink[]
  legalLinks?: readonly FooterLink[]
} = {}) {
  return (
    <FooterFrame xstyle={styles.frame}>
      <Stack>
        <Flex xstyle={[footerStyles.row, styles.main]}>
          <FooterBrand brand={brand} homeHref={homeHref} />
          <FooterLinks label="Footer" links={links} inline />
        </Flex>
        <Flex xstyle={[footerStyles.row, styles.legal]}>
          <FooterCopyright brand={brand} />
          <FooterLinks label="Legal" links={legalLinks} inline />
        </Flex>
      </Stack>
    </FooterFrame>
  )
}
