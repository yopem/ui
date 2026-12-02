import type { MouseEvent, MouseEventHandler } from "react"

import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@registry/providers/base-ui/components/ui/collapsible"
import { Link as UiLink } from "@registry/providers/base-ui/components/ui/link"
import { ScrollArea } from "@registry/providers/base-ui/components/ui/scroll-area"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ChevronDownIcon } from "lucide-react"
import { useState } from "react"

import {
  isDocsNavigationClick,
  rememberDocsNavigationFocus,
} from "./docs-navigation-focus"
import { navigationGroups } from "./navigation"
import { componentPath, providerFromPath } from "./provider"

const primitiveStyles = stylex.create({
  documentationNavigation: { flex: 1, minBlockSize: 0 },
  documentation: { paddingBlock: "0.5rem", paddingInline: "0.5rem" },
  ul: {
    listStyleType: "none",
    paddingBlock: "calc(var(--spacing) * 0)",
    paddingInline: "calc(var(--spacing) * 0)",
    margin: "calc(var(--spacing) * 0)",
  },
  li2: {
    color: tokens["--muted-foreground"],
    fontSize: "0.75rem",
    fontWeight: 500,
    letterSpacing: "0.01em",
    paddingInline: "0.75rem",
    paddingBlock: "1.25rem 0.625rem",
  },
  uiLink: {
    display: "block",
    color: {
      default: tokens["--muted-foreground"],
      ":is(:hover, [data-hover]):not(:disabled, [disabled], [aria-disabled=true], [data-disabled])":
        tokens["--sidebar-accent-foreground"],
    },
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    borderRadius: tokens["--radius"],
    textDecoration: "none",
    fontSize: "0.875rem",
    lineHeight: 1.4,
    backgroundColor: {
      ":is(:hover, [data-hover]):not(:disabled, [disabled], [aria-disabled=true], [data-disabled])":
        tokens["--sidebar-accent"],
    },
    outlineColor: {
      ":is(:focus-visible, [data-focus-visible])": tokens["--ring"],
    },
    outlineStyle: { ":is(:focus-visible, [data-focus-visible])": "solid" },
    outlineWidth: { ":is(:focus-visible, [data-focus-visible])": 2 },
    outlineOffset: { ":is(:focus-visible, [data-focus-visible])": 2 },
  },
})

export function DocsNavigation({
  onNavigate,
  pathname,
}: {
  onNavigate?: () => void
  pathname: string
}) {
  const [groupNames, setGroupNames] = useState(() =>
    navigationGroups
      .filter((group) =>
        group.pages.some(
          (page) =>
            componentPath(page.url, providerFromPath(pathname)) === pathname,
        ),
      )
      .map((group) => group.name),
  )

  const openGroups = new Set(groupNames)

  const handleGroupOpenChange = useEventCallback(
    (name: string, open: boolean) => {
      setGroupNames((groups) =>
        open
          ? [...groups, name]
          : groups.filter((groupName) => groupName !== name),
      )
    },
  )

  const handlePageNavigation = useEventCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (!isDocsNavigationClick(event)) return

      if (event.detail === 0 || onNavigate)
        rememberDocsNavigationFocus(event.currentTarget.href)
      onNavigate?.()
    },
  )

  const handleResourceNavigation = useEventCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (isDocsNavigationClick(event)) onNavigate?.()
    },
  )

  return (
    <ScrollArea
      aria-label="Documentation navigation"
      overscrollContain
      scrollFade
      xstyle={primitiveStyles.documentationNavigation}
    >
      <Box
        render={<nav />}
        aria-label="Documentation"
        xstyle={primitiveStyles.documentation}
      >
        <Box render={<ul />} xstyle={primitiveStyles.ul}>
          {navigationGroups.map((group) => (
            <DocsNavigationGroup
              key={group.name}
              group={group}
              pathname={pathname}
              open={openGroups.has(group.name)}
              onOpenChange={handleGroupOpenChange}
              onNavigate={handlePageNavigation}
            />
          ))}
          <Box render={<li />} xstyle={primitiveStyles.li2}>
            Resources
          </Box>
          <Box render={<li />}>
            <UiLink
              href="/llms.txt"
              onClick={handleResourceNavigation}
              xstyle={primitiveStyles.uiLink}
            >
              llms.txt
            </UiLink>
          </Box>
        </Box>
      </Box>
    </ScrollArea>
  )
}

export function DocsNavigationGroup({
  group,
  pathname,
  open,
  onOpenChange,
  onNavigate,
}: {
  group: (typeof navigationGroups)[number]
  pathname: string
  open: boolean
  onOpenChange: (name: string, open: boolean) => void
  onNavigate: MouseEventHandler<HTMLAnchorElement>
}) {
  const handleOpenChange = useEventCallback((nextOpen: boolean) => {
    onOpenChange(group.name, nextOpen)
  })

  return (
    <Box render={<li />}>
      <Collapsible open={open} onOpenChange={handleOpenChange}>
        <CollapsibleTrigger xstyle={styles.group}>
          {group.name}
          <ChevronDownIcon
            aria-hidden="true"
            size={14}
            {...stylex.props(styles.chevron)}
          />
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <Box render={<ul />} xstyle={primitiveStyles.ul}>
            {group.pages.map((item) => {
              const url = componentPath(item.url, providerFromPath(pathname))

              return (
                <Box render={<li />} key={item.url}>
                  <a
                    href={url}
                    aria-current={pathname === url ? "page" : undefined}
                    onClick={onNavigate}
                    {...stylex.props(
                      styles.link,
                      pathname === url && styles.active,
                    )}
                  >
                    {item.name}
                  </a>
                </Box>
              )
            })}
          </Box>
        </CollapsiblePanel>
      </Collapsible>
    </Box>
  )
}

const styles = stylex.create({
  group: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    inlineSize: "100%",
    borderWidth: 0,
    backgroundColor: "transparent",
    color: tokens["--sidebar-foreground"],
    fontFamily: "inherit",
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingInline: "0.5rem",
    paddingBlock: "0.75rem",
    borderRadius: tokens["--radius"],
    cursor: "pointer",
    ":hover": { backgroundColor: tokens["--sidebar-accent"] },
    ":focus-visible": {
      outline: `2px solid ${tokens["--ring"]}`,
      outlineOffset: 2,
    },
  },
  chevron: {
    transform: {
      default: "rotate(-90deg)",
      ":is([aria-expanded=true] > *)": "rotate(0deg)",
    },
  },
  link: {
    display: "block",
    color: tokens["--muted-foreground"],
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
    borderRadius: tokens["--radius"],
    textDecoration: "none",
    fontSize: "0.875rem",
    lineHeight: 1.4,
    ":hover": {
      backgroundColor: tokens["--sidebar-accent"],
      color: tokens["--sidebar-accent-foreground"],
    },
    ":focus-visible": {
      outlineColor: tokens["--ring"],
      outlineStyle: "solid",
      outlineWidth: 2,
      outlineOffset: 2,
    },
  },
  active: {
    backgroundColor: tokens["--background"],
    color: tokens["--foreground"],
    fontWeight: 500,
  },
})
