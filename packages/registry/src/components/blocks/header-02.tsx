"use client"

import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { HeaderProps } from "./header-navigation"

import {
  HeaderAction,
  HeaderBrand,
  HeaderFrame,
  HeaderLinks,
  HeaderMenuButton,
  HeaderNavigation,
} from "./header-navigation"

const wide = "@container header-navigation (min-width: 42rem)"

const links = [
  { label: "Latest issue", href: "#latest", current: true },
  { label: "Essays", href: "#essays" },
  { label: "Dispatches", href: "#dispatches" },
  { label: "Archive", href: "#archive" },
]

const action = { label: "Subscribe", href: "#subscribe" }

const styles = stylex.create({
  masthead: {
    maxInlineSize: "66rem",
    gridTemplateAreas: {
      default: '"brand brand" "action toggle" "nav nav"',
      [wide]: '"brand brand brand" "action nav nav"',
    },
    gridTemplateColumns: {
      default: "minmax(0, 1fr) auto",
      [wide]: "auto minmax(0, 1fr) minmax(0, 1fr)",
    },
  },
  brand: {
    justifySelf: "stretch",
    justifyContent: "center",
    textAlign: "center",
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: tokens["--border"],
    borderRadius: 0,
    fontSize: "clamp(1.75rem, 6cqi, 3.25rem)",
    fontWeight: 750,
    letterSpacing: "-0.065em",
    paddingBlock: `calc(${tokens["--spacing"]} * 4)`,
  },
  links: { justifyContent: { default: "start", [wide]: "end" } },
  subscribe: {
    backgroundColor: {
      default: tokens["--secondary"],
      ":hover": tokens["--accent"],
    },
    color: tokens["--secondary-foreground"],
  },
})

export function Header02({
  brand = "Field Notes",
  homeHref,
  links: items = links,
  action: primary = action,
}: HeaderProps = {}) {
  return (
    <HeaderFrame xstyle={styles.masthead}>
      <HeaderBrand href={homeHref} xstyle={styles.brand}>
        {brand}
      </HeaderBrand>
      <HeaderAction link={primary} xstyle={styles.subscribe} />
      <HeaderMenuButton />
      <HeaderNavigation>
        <HeaderLinks links={items} xstyle={styles.links} />
      </HeaderNavigation>
    </HeaderFrame>
  )
}
