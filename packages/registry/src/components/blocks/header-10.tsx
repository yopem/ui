"use client"

import { Grid } from "@registry/components/ui/grid"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Grid2X2Icon } from "lucide-react"

import type { HeaderLink, HeaderProps } from "./header-navigation"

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
  { label: "Boards", href: "#boards", current: true },
  { label: "Inbox", href: "#inbox" },
  { label: "Team", href: "#team" },
]

const resources = [
  { label: "Handbook", href: "#handbook" },
  { label: "Keyboard shortcuts", href: "#keyboard-shortcuts" },
]

const action = { label: "Workspace settings", href: "#settings" }

const styles = stylex.create({
  directory: {
    border: `1px solid ${tokens["--border"]}`,
    borderRadius: tokens["--radius"],
    backgroundColor: tokens["--muted"],
    padding: `calc(${tokens["--spacing"]} * 3)`,
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [wide]: "repeat(2, minmax(0, 1fr))",
    },
    gap: `calc(${tokens["--spacing"]} * 3)`,
  },
  section: { alignContent: "start" },
  secondary: {
    borderBlockStartWidth: { default: 1, [wide]: 0 },
    borderBlockStartStyle: "solid",
    borderBlockStartColor: tokens["--border"],
    borderInlineStartWidth: { default: 0, [wide]: 1 },
    borderInlineStartStyle: "solid",
    borderInlineStartColor: tokens["--border"],
    paddingBlockStart: {
      default: `calc(${tokens["--spacing"]} * 3)`,
      [wide]: "0",
    },
    paddingInlineStart: {
      default: "0",
      [wide]: `calc(${tokens["--spacing"]} * 3)`,
    },
  },
  label: {
    color: tokens["--muted-foreground"],
    fontSize: "0.8125rem",
    fontWeight: 550,
    paddingInline: `calc(${tokens["--spacing"]} * 2)`,
  },
  settings: {
    backgroundColor: {
      default: tokens["--secondary"],
      ":hover": tokens["--accent"],
    },
    color: tokens["--secondary-foreground"],
  },
})

export function Header10({
  brand = "Patchwork",
  homeHref,
  links: items = links,
  action: primary = action,
  resourceLinks = resources,
}: HeaderProps & { resourceLinks?: readonly HeaderLink[] } = {}) {
  return (
    <HeaderFrame xstyle={headerLayouts.band}>
      <HeaderBrand href={homeHref}>
        <Grid2X2Icon aria-hidden="true" size={20} />
        {brand}
      </HeaderBrand>
      <HeaderAction
        link={primary}
        xstyle={[headerLayouts.end, styles.settings]}
      />
      <HeaderMenuButton />
      <HeaderNavigation>
        <Grid xstyle={styles.directory}>
          <Grid xstyle={styles.section}>
            <Text xstyle={styles.label}>Workspace</Text>
            <HeaderLinks links={items} />
          </Grid>
          {resourceLinks.length > 0 && (
            <Grid xstyle={[styles.section, styles.secondary]}>
              <Text xstyle={styles.label}>Resources</Text>
              <HeaderLinks links={resourceLinks} />
            </Grid>
          )}
        </Grid>
      </HeaderNavigation>
    </HeaderFrame>
  )
}
