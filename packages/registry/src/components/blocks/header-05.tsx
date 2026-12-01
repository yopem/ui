"use client"

import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ShoppingBagIcon } from "lucide-react"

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

const links = [
  { label: "New arrivals", href: "#new", current: true },
  { label: "Clothing", href: "#clothing" },
  { label: "Footwear", href: "#footwear" },
  { label: "Accessories", href: "#accessories" },
]

const action = { label: "Bag", href: "#bag" }

const styles = stylex.create({
  brand: { fontSize: "1.375rem", fontWeight: 750 },
  categories: {
    borderRadius: tokens["--radius"],
    backgroundColor: tokens["--muted"],
    padding: tokens["--spacing"],
  },
  category: {
    borderRadius: tokens["--radius-full"],
    paddingInline: `calc(${tokens["--spacing"]} * 4)`,
  },
  bag: {
    gap: `calc(${tokens["--spacing"]} * 2)`,
    backgroundColor: {
      default: tokens["--secondary"],
      ":hover": tokens["--accent"],
    },
    color: tokens["--secondary-foreground"],
  },
})

export function Header05({
  brand = "Acme Inc.",
  homeHref,
  links: items = links,
  action: primary = action,
}: HeaderProps = {}) {
  return (
    <HeaderFrame xstyle={headerLayouts.band}>
      <HeaderBrand href={homeHref} xstyle={styles.brand}>
        {brand}
      </HeaderBrand>
      {primary && (
        <HeaderAction link={primary} xstyle={[headerLayouts.end, styles.bag]}>
          <ShoppingBagIcon aria-hidden="true" size={16} />
          {primary.label}
        </HeaderAction>
      )}
      <HeaderMenuButton />
      <HeaderNavigation xstyle={styles.categories}>
        <HeaderLinks
          links={items}
          xstyle={headerLayouts.centered}
          linkXstyle={styles.category}
        />
      </HeaderNavigation>
    </HeaderFrame>
  )
}
