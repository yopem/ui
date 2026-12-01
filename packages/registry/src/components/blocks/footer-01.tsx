import { Flex } from "@registry/components/ui/flex"

import type { FooterIdentity, FooterLink } from "./footer-shared"

import {
  FooterBrand,
  FooterCopyright,
  FooterFrame,
  FooterLinks,
  footerResources,
  footerStyles,
} from "./footer-shared"

const defaultLinks = [footerResources.components, footerResources.source]

export function Footer01({
  brand,
  homeHref,
  links = defaultLinks,
}: FooterIdentity & { links?: readonly FooterLink[] } = {}) {
  return (
    <FooterFrame>
      <Flex xstyle={footerStyles.row}>
        <FooterBrand brand={brand} homeHref={homeHref} />
        <FooterLinks label="Footer" links={links} inline />
        <FooterCopyright brand={brand} />
      </Flex>
    </FooterFrame>
  )
}
