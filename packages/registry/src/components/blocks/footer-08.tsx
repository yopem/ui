import { Flex } from "@registry/components/ui/flex"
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
  footerResources.source,
  footerResources.issues,
  footerResources.releases,
]

const styles = stylex.create({
  links: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 3)`,
  },
  card: {
    border: `1px solid ${tokens["--border"]}`,
    borderRadius: tokens["--radius"],
    backgroundColor: {
      default: tokens["--card"],
      ":hover": tokens["--accent"],
    },
    inlineSize: "100%",
    minBlockSize: "3.5rem",
    paddingInline: `calc(${tokens["--spacing"]} * 4)`,
    fontWeight: 600,
  },
})

export function Footer08({
  brand,
  homeHref,
  heading = "Work with the community",
  description = "Read the source, share feedback, or follow releases.",
  links = defaultLinks,
}: FooterIdentity & {
  heading?: string
  description?: string
  links?: readonly FooterLink[]
} = {}) {
  return (
    <FooterFrame>
      <Stack>
        <Stack>
          <h2 {...stylex.props(footerStyles.heading)}>{heading}</h2>
          <Text xstyle={footerStyles.note}>{description}</Text>
        </Stack>
        <FooterLinks
          label="Community"
          links={links}
          xstyle={styles.links}
          linkXstyle={styles.card}
        />
        <Flex xstyle={[footerStyles.divided, footerStyles.row]}>
          <FooterBrand brand={brand} homeHref={homeHref} />
          <FooterCopyright brand={brand} />
        </Flex>
      </Stack>
    </FooterFrame>
  )
}
