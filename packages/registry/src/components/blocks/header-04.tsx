"use client"

import { Flex } from "@registry/components/ui/flex"
import { Grid } from "@registry/components/ui/grid"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ArrowUpRightIcon, LayersIcon } from "lucide-react"

import type { HeaderLink, HeaderProps } from "./header-navigation"

import {
  HeaderAction,
  HeaderBrand,
  HeaderFrame,
  HeaderMenuButton,
  HeaderNavigation,
  HeaderNavLink,
  headerLayouts,
} from "./header-navigation"

type FeatureLink = HeaderLink & { description?: string }

const wide = "@container header-navigation (min-width: 42rem)"

const links: readonly FeatureLink[] = [
  {
    label: "Collections",
    href: "#collections",
    description: "Browse the design archive",
  },
  {
    label: "Materials",
    href: "#materials",
    description: "Find finishes and samples",
  },
  {
    label: "Studio visits",
    href: "#studio-visits",
    description: "Plan a visit to the workshop",
  },
]

const action = { label: "Contact the studio", href: "#contact" }

const styles = stylex.create({
  tiles: {
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [wide]: "repeat(3, minmax(0, 1fr))",
    },
    gap: `calc(${tokens["--spacing"]} * 2)`,
  },
  tile: {
    alignItems: "start",
    justifyContent: "space-between",
    border: `1px solid ${tokens["--card-border"]}`,
    borderRadius: tokens["--radius"],
    backgroundColor: {
      default: tokens["--card"],
      ":hover": tokens["--accent"],
    },
    padding: `calc(${tokens["--spacing"]} * 3)`,
  },
  copy: { flexDirection: "column", gap: tokens["--spacing"] },
  description: { fontSize: "0.8125rem", color: tokens["--muted-foreground"] },
  arrow: { flexShrink: 0 },
})

export function Header04({
  brand = "Assembly",
  homeHref,
  links: items = links,
  action: primary = action,
}: Omit<HeaderProps, "links"> & { links?: readonly FeatureLink[] } = {}) {
  return (
    <HeaderFrame xstyle={headerLayouts.band}>
      <HeaderBrand href={homeHref}>
        <LayersIcon aria-hidden="true" size={20} />
        {brand}
      </HeaderBrand>
      <HeaderAction link={primary} xstyle={headerLayouts.end} />
      <HeaderMenuButton />
      <HeaderNavigation>
        <Grid xstyle={styles.tiles}>
          {items.map((link) => (
            <HeaderNavLink key={link.href} link={link} xstyle={styles.tile}>
              <Flex xstyle={styles.copy}>
                {link.label}
                {link.description && (
                  <Text xstyle={styles.description}>{link.description}</Text>
                )}
              </Flex>
              <ArrowUpRightIcon
                aria-hidden="true"
                size={16}
                {...stylex.props(styles.arrow)}
              />
            </HeaderNavLink>
          ))}
        </Grid>
      </HeaderNavigation>
    </HeaderFrame>
  )
}
