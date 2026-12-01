"use client"

import { Flex } from "@registry/components/ui/flex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { LandmarkIcon } from "lucide-react"

import type { HeaderLink, HeaderProps } from "./header-navigation"

import {
  HeaderAction,
  HeaderBrand,
  HeaderFrame,
  HeaderLinks,
  HeaderMenuButton,
  HeaderNavigation,
  HeaderNavLink,
} from "./header-navigation"

const wide = "@container header-navigation (min-width: 42rem)"

const links = [
  { label: "Residents", href: "#residents" },
  { label: "Business", href: "#business" },
  { label: "Council", href: "#council" },
  { label: "Visit", href: "#visit" },
]

const utilities = [
  { label: "Accessibility", href: "#accessibility" },
  { label: "Contact", href: "#contact" },
]

const action = { label: "Pay a bill", href: "#payments" }

const styles = stylex.create({
  layout: {
    gridTemplateAreas: {
      default: '"utility utility" "brand toggle" "nav nav" "action action"',
      [wide]: '"utility utility utility" "brand nav action"',
    },
    gridTemplateColumns: {
      default: "minmax(0, 1fr) auto",
      [wide]: "auto minmax(0, 1fr) auto",
    },
    paddingBlockStart: 0,
  },
  utility: {
    gridArea: "utility",
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: tokens["--border"],
    backgroundColor: tokens["--muted"],
    paddingInline: tokens["--spacing"],
  },
  utilityLinks: { justifyContent: "end", flexWrap: "wrap" },
  utilityLink: { color: tokens["--muted-foreground"], fontSize: "0.8125rem" },
  crest: { flexShrink: 0 },
})

export function Header08({
  brand = "City of Fairhaven",
  homeHref,
  links: items = links,
  action: primary = action,
  utilityLinks = utilities,
}: HeaderProps & { utilityLinks?: readonly HeaderLink[] } = {}) {
  return (
    <HeaderFrame xstyle={styles.layout}>
      {utilityLinks.length > 0 && (
        <nav aria-label="City services" {...stylex.props(styles.utility)}>
          <Flex xstyle={styles.utilityLinks}>
            {utilityLinks.map((link) => (
              <HeaderNavLink
                key={link.href}
                link={link}
                xstyle={styles.utilityLink}
              />
            ))}
          </Flex>
        </nav>
      )}
      <HeaderBrand href={homeHref}>
        <LandmarkIcon
          aria-hidden="true"
          size={23}
          {...stylex.props(styles.crest)}
        />
        {brand}
      </HeaderBrand>
      <HeaderMenuButton />
      <HeaderNavigation>
        <HeaderLinks links={items} />
      </HeaderNavigation>
      <HeaderAction link={primary} />
    </HeaderFrame>
  )
}
