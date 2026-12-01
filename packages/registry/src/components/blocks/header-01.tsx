"use client"

import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ApertureIcon } from "lucide-react"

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
  { label: "Overview", href: "#overview", current: true },
  { label: "Projects", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
]

const action = { label: "Get started", href: "#get-started" }

const styles = stylex.create({
  surface: {
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: tokens["--border"],
  },
})

export function Header01({
  brand = "Aperture",
  homeHref,
  links: items = links,
  action: primary = action,
}: HeaderProps = {}) {
  return (
    <HeaderFrame xstyle={headerLayouts.bar} surfaceXstyle={styles.surface}>
      <HeaderBrand href={homeHref}>
        <ApertureIcon aria-hidden="true" size={20} />
        {brand}
      </HeaderBrand>
      <HeaderMenuButton />
      <HeaderNavigation>
        <HeaderLinks links={items} xstyle={headerLayouts.centered} />
      </HeaderNavigation>
      <HeaderAction link={primary} />
    </HeaderFrame>
  )
}
