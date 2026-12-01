"use client"

import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ActivityIcon, RadioIcon } from "lucide-react"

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
  { label: "Platform", href: "#platform" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
]

const action = { label: "View dashboard", href: "#dashboard" }

const styles = stylex.create({
  layout: {
    gridTemplateAreas: {
      default: '"notice notice" "brand toggle" "nav nav" "action action"',
      [wide]: '"notice notice notice" "brand nav action"',
    },
  },
  notice: {
    gridArea: "notice",
    alignItems: "center",
    justifyContent: "center",
    display: "flex",
    gap: tokens["--spacing"],
    padding: `calc(${tokens["--spacing"]} * 2)`,
    borderRadius: tokens["--radius-sm"],
    backgroundColor: tokens["--muted"],
    color: tokens["--muted-foreground"],
    fontSize: "0.8125rem",
    textAlign: "center",
  },
  signal: { color: tokens["--success-foreground"], flexShrink: 0 },
})

export function Header03({
  brand = "Relay",
  homeHref,
  links: items = links,
  action: primary = action,
  notice = "All systems operational",
}: HeaderProps & { notice?: string } = {}) {
  return (
    <HeaderFrame xstyle={[headerLayouts.bar, styles.layout]}>
      <Text xstyle={styles.notice}>
        <RadioIcon
          aria-hidden="true"
          size={14}
          {...stylex.props(styles.signal)}
        />
        {notice}
      </Text>
      <HeaderBrand href={homeHref}>
        <ActivityIcon aria-hidden="true" size={20} />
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
