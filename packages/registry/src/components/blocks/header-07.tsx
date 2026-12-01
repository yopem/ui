"use client"

import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { MoveUpRightIcon, OrbitIcon } from "lucide-react"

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
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "About", href: "#about" },
]

const action = { label: "Book a call", href: "#book" }

const styles = stylex.create({
  surface: { paddingBlock: `calc(${tokens["--spacing"]} * 3)` },
  capsule: {
    maxInlineSize: "54rem",
    marginInline: { default: tokens["--spacing"], [wide]: "auto" },
    border: `1px solid ${tokens["--border"]}`,
    borderRadius: {
      default: tokens["--radius"],
      [wide]: tokens["--radius-full"],
    },
    backgroundColor: tokens["--card"],
    color: tokens["--card-foreground"],
    boxShadow: tokens["--shadow-sm"],
  },
  pill: { borderRadius: tokens["--radius-full"] },
})

export function Header07({
  brand = "Orbit Studio",
  homeHref,
  links: items = links,
  action: primary = action,
}: HeaderProps = {}) {
  return (
    <HeaderFrame
      xstyle={[headerLayouts.bar, styles.capsule]}
      surfaceXstyle={styles.surface}
    >
      <HeaderBrand href={homeHref} xstyle={styles.pill}>
        <OrbitIcon aria-hidden="true" size={21} />
        {brand}
      </HeaderBrand>
      <HeaderMenuButton />
      <HeaderNavigation>
        <HeaderLinks
          links={items}
          xstyle={headerLayouts.centered}
          linkXstyle={styles.pill}
        />
      </HeaderNavigation>
      {primary && (
        <HeaderAction link={primary} xstyle={styles.pill}>
          {primary.label}
          <MoveUpRightIcon aria-hidden="true" size={14} />
        </HeaderAction>
      )}
    </HeaderFrame>
  )
}
