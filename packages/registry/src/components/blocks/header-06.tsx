"use client"

import { Flex } from "@registry/components/ui/flex"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { BookOpenIcon } from "lucide-react"

import type { HeaderProps } from "./header-navigation"

import {
  HeaderAction,
  HeaderBrand,
  HeaderFrame,
  HeaderLinks,
  HeaderMenuButton,
  HeaderNavigation,
  headerLayouts,
} from "./header-navigation"

const wide = "@container header-navigation (min-width: 42rem)"

const links = [
  { label: "Quickstart", href: "#quickstart", current: true },
  { label: "Guides", href: "#guides" },
  { label: "Examples", href: "#examples" },
  { label: "Changelog", href: "#changelog" },
]

const action = { label: "API reference", href: "#api" }

const styles = stylex.create({
  identity: { gridArea: "brand", alignItems: "center", flexWrap: "wrap" },
  version: {
    backgroundColor: tokens["--secondary"],
    color: tokens["--secondary-foreground"],
    borderRadius: tokens["--radius-sm"],
    fontFamily: tokens["--font-mono"],
    fontSize: "0.75rem",
    paddingInline: `calc(${tokens["--spacing"]} * 1.5)`,
    overflowWrap: "anywhere",
  },
  rail: {
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: tokens["--border"],
    paddingBlockEnd: tokens["--spacing"],
  },
  section: {
    borderRadius: { default: tokens["--radius-sm"], [wide]: "0" },
    fontFamily: tokens["--font-mono"],
  },
})

export function Header06({
  brand = "Scribe Docs",
  homeHref,
  links: items = links,
  action: primary = action,
  version = "v2.4",
}: HeaderProps & { version?: string } = {}) {
  return (
    <HeaderFrame xstyle={headerLayouts.band}>
      <Flex xstyle={styles.identity}>
        <HeaderBrand href={homeHref}>
          <BookOpenIcon aria-hidden="true" size={18} />
          {brand}
        </HeaderBrand>
        {version && <Text xstyle={styles.version}>{version}</Text>}
      </Flex>
      <HeaderAction link={primary} xstyle={headerLayouts.end} />
      <HeaderMenuButton />
      <HeaderNavigation xstyle={styles.rail}>
        <HeaderLinks links={items} linkXstyle={styles.section} />
      </HeaderNavigation>
    </HeaderFrame>
  )
}
