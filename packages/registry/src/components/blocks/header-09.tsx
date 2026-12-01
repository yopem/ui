"use client"

import { Flex } from "@registry/components/ui/flex"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { TicketIcon } from "lucide-react"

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
  { label: "Lineup", href: "#lineup" },
  { label: "Schedule", href: "#schedule" },
  { label: "Venue", href: "#venue" },
]

const action = { label: "Get tickets", href: "#tickets" }

const styles = stylex.create({
  layout: {
    gridTemplateAreas: {
      default: '"brand toggle" "nav nav" "action action"',
      [wide]: '"brand nav action"',
    },
    gridTemplateColumns: {
      default: "minmax(0, 1fr) auto",
      [wide]: "minmax(0, 1.2fr) minmax(0, 1fr) auto",
    },
    borderBlockStartWidth: 1,
    borderBlockStartStyle: "solid",
    borderBlockStartColor: tokens["--border"],
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: tokens["--border"],
    maxInlineSize: "72rem",
  },
  identity: { gridArea: "brand", flexDirection: "column", alignItems: "start" },
  wordmark: { fontSize: "clamp(1.125rem, 3cqi, 1.75rem)", fontWeight: 750 },
  date: {
    color: tokens["--muted-foreground"],
    fontSize: "0.8125rem",
    overflowWrap: "anywhere",
    paddingInline: `calc(${tokens["--spacing"]} * 2)`,
  },
  schedule: {
    borderInlineStartWidth: { default: 0, [wide]: 1 },
    borderInlineStartStyle: "dashed",
    borderInlineStartColor: tokens["--border"],
    paddingInlineStart: {
      default: "0",
      [wide]: `calc(${tokens["--spacing"]} * 2)`,
    },
  },
  ticket: {
    justifySelf: "stretch",
    justifyContent: "center",
    gap: `calc(${tokens["--spacing"]} * 2)`,
    paddingBlock: `calc(${tokens["--spacing"]} * 2)`,
  },
})

export function Header09({
  brand = "Open Air Sessions",
  homeHref,
  links: items = links,
  action: primary = action,
  date = "June 12–14, 2027",
}: HeaderProps & { date?: string } = {}) {
  return (
    <HeaderFrame xstyle={styles.layout}>
      <Flex xstyle={styles.identity}>
        <HeaderBrand href={homeHref} xstyle={styles.wordmark}>
          {brand}
        </HeaderBrand>
        {date && <Text xstyle={styles.date}>{date}</Text>}
      </Flex>
      <HeaderMenuButton />
      <HeaderNavigation xstyle={styles.schedule}>
        <HeaderLinks links={items} />
      </HeaderNavigation>
      {primary && (
        <HeaderAction link={primary} xstyle={styles.ticket}>
          <TicketIcon aria-hidden="true" size={18} />
          {primary.label}
        </HeaderAction>
      )}
    </HeaderFrame>
  )
}
