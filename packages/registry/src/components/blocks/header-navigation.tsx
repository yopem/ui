"use client"

import type { StyleXStyle } from "@registry/lib/stylex"
import type { KeyboardEvent, MouseEvent, ReactNode } from "react"

import { Flex } from "@registry/components/ui/flex"
import { Grid } from "@registry/components/ui/grid"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { GalleryVerticalEndIcon, MenuIcon, XIcon } from "lucide-react"
import { createContext, use, useId, useRef, useState } from "react"

export interface HeaderLink {
  label: string
  href: string
  current?: boolean
}

export interface HeaderProps {
  brand?: string
  homeHref?: string
  links?: readonly HeaderLink[]
  action?: HeaderLink | null
}

const wide = "@container header-navigation (min-width: 42rem)"

const styles = stylex.create({
  frame: {
    containerType: "inline-size",
    containerName: "header-navigation",
    backgroundColor: tokens["--background"],
    color: tokens["--foreground"],
    fontFamily: tokens["--font-sans"],
    inlineSize: "100%",
  },
  grid: {
    alignItems: "center",
    gap: `calc(${tokens["--spacing"]} * 2)`,
    gridTemplateAreas: '"brand toggle" "nav nav" "action action"',
    gridTemplateColumns: "minmax(0, 1fr) auto",
    marginInline: "auto",
    maxInlineSize: "90rem",
    paddingBlock: `calc(${tokens["--spacing"]} * 2)`,
    paddingInline: `calc(${tokens["--spacing"]} * 4)`,
  },
  brand: {
    gridArea: "brand",
    justifySelf: "start",
    gap: `calc(${tokens["--spacing"]} * 2)`,
    fontWeight: 650,
    lineHeight: 1.2,
    letterSpacing: "-0.035em",
  },
  nav: {
    gridArea: "nav",
    display: { default: "none", [wide]: "block" },
    minInlineSize: 0,
  },
  navOpen: {
    display: "block",
  },
  links: {
    flexDirection: { default: "column", [wide]: "row" },
    flexWrap: { default: "nowrap", [wide]: "wrap" },
    gap: tokens["--spacing"],
  },
  control: {
    alignItems: "center",
    borderRadius: tokens["--radius-sm"],
    boxSizing: "border-box",
    display: "inline-flex",
    gap: tokens["--spacing"],
    minBlockSize: "2.75rem",
    minInlineSize: 0,
    outline: {
      default: "none",
      ":focus-visible": `2px solid ${tokens["--ring"]}`,
    },
    outlineOffset: 2,
    overflowWrap: "anywhere",
    paddingInline: `calc(${tokens["--spacing"]} * 2)`,
  },
  link: {
    backgroundColor: { default: "transparent", ":hover": tokens["--accent"] },
    color: tokens["--foreground"],
    fontSize: "0.875rem",
    textDecoration: "none",
  },
  current: {
    fontWeight: 650,
    textDecoration: "underline",
    textUnderlineOffset: "0.25em",
  },
  toggle: {
    gridArea: "toggle",
    display: { default: "inline-flex", [wide]: "none" },
    border: `1px solid ${tokens["--border"]}`,
    borderRadius: tokens["--radius"],
    backgroundColor: {
      default: tokens["--control-background"],
      ":hover": tokens["--accent"],
    },
    color: tokens["--foreground"],
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: "0.875rem",
    paddingInline: `calc(${tokens["--spacing"]} * 3)`,
  },
  action: {
    gridArea: "action",
    justifySelf: "start",
    borderRadius: tokens["--radius"],
    backgroundColor: tokens["--primary"],
    color: tokens["--primary-foreground"],
    fontWeight: 550,
    paddingInline: `calc(${tokens["--spacing"]} * 3)`,
    textDecoration: { default: "none", ":hover": "underline" },
    textUnderlineOffset: "0.2em",
  },
})

export const headerLayouts = stylex.create({
  bar: {
    gridTemplateAreas: {
      default: '"brand toggle" "nav nav" "action action"',
      [wide]: '"brand nav action"',
    },
    gridTemplateColumns: {
      default: "minmax(0, 1fr) auto",
      [wide]: "auto minmax(0, 1fr) auto",
    },
  },
  band: {
    gridTemplateAreas: {
      default: '"brand brand" "action toggle" "nav nav"',
      [wide]: '"brand action" "nav nav"',
    },
  },
  end: {
    justifySelf: { default: "start", [wide]: "end" },
  },
  centered: {
    justifyContent: { default: "start", [wide]: "center" },
  },
})

/** @internal */
export function useHeaderDisclosure() {
  const id = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  function close() {
    const trigger = triggerRef.current

    if (!open || !trigger?.getClientRects().length) {
      return false
    }

    setOpen(false)
    trigger.focus()

    return true
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && !event.defaultPrevented && close()) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  function handleLinkClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      !event.defaultPrevented &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      !event.shiftKey
    ) {
      close()
    }
  }

  function toggle() {
    setOpen((previous) => !previous)
  }

  return { handleKeyDown, handleLinkClick, id, open, toggle, triggerRef }
}

const HeaderDisclosure = createContext<ReturnType<
  typeof useHeaderDisclosure
> | null>(null)

/** @internal */
export function useHeaderParts() {
  const disclosure = use(HeaderDisclosure)

  if (!disclosure) {
    throw new Error("Header navigation parts must be inside HeaderFrame.")
  }

  return disclosure
}

export function HeaderFrame({
  children,
  xstyle,
  surfaceXstyle,
}: {
  children: ReactNode
  xstyle?: StyleXStyle
  surfaceXstyle?: StyleXStyle
}) {
  const disclosure = useHeaderDisclosure()

  return (
    <header {...stylex.props(styles.frame, surfaceXstyle)}>
      <HeaderDisclosure value={disclosure}>
        <Grid xstyle={[styles.grid, xstyle]}>{children}</Grid>
      </HeaderDisclosure>
    </header>
  )
}

export function HeaderBrand({
  href = "#home",
  children,
  xstyle,
}: {
  href?: string
  children: ReactNode
  xstyle?: StyleXStyle
}) {
  return (
    <a
      data-block-hover="control"
      href={href}
      {...stylex.props(styles.control, styles.link, styles.brand, xstyle)}
    >
      <GalleryVerticalEndIcon aria-hidden="true" size={16} />
      {children}
    </a>
  )
}

export function HeaderMenuButton() {
  const { handleKeyDown, id, open, toggle, triggerRef } = useHeaderParts()

  return (
    <button
      data-block-hover="control"
      ref={triggerRef}
      type="button"
      aria-expanded={open}
      aria-controls={id}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      {...stylex.props(styles.control, styles.toggle)}
    >
      {open ? (
        <XIcon aria-hidden="true" size={16} />
      ) : (
        <MenuIcon aria-hidden="true" size={16} />
      )}
      Menu
    </button>
  )
}

export function HeaderNavigation({
  children,
  xstyle,
}: {
  children: ReactNode
  xstyle?: StyleXStyle
}) {
  const { id, open } = useHeaderParts()

  return (
    <nav
      id={id}
      aria-label="Primary"
      {...stylex.props(styles.nav, open && styles.navOpen, xstyle)}
    >
      {children}
    </nav>
  )
}

export function HeaderNavLink({
  link,
  children,
  xstyle,
}: {
  link: HeaderLink
  children?: ReactNode
  xstyle?: StyleXStyle
}) {
  const { handleKeyDown, handleLinkClick } = useHeaderParts()

  return (
    <a
      data-block-hover="control"
      href={link.href}
      aria-current={link.current ? "page" : undefined}
      onClick={handleLinkClick}
      onKeyDown={handleKeyDown}
      {...stylex.props(
        styles.control,
        styles.link,
        link.current && styles.current,
        xstyle,
      )}
    >
      {children ?? link.label}
    </a>
  )
}

export function HeaderLinks({
  links,
  xstyle,
  linkXstyle,
}: {
  links: readonly HeaderLink[]
  xstyle?: StyleXStyle
  linkXstyle?: StyleXStyle
}) {
  return (
    <Flex xstyle={[styles.links, xstyle]}>
      {links.map((link) => (
        <HeaderNavLink key={link.href} link={link} xstyle={linkXstyle} />
      ))}
    </Flex>
  )
}

export function HeaderAction({
  link,
  children,
  xstyle,
}: {
  link?: HeaderLink | null
  children?: ReactNode
  xstyle?: StyleXStyle
}) {
  if (!link) {
    return null
  }

  return (
    <HeaderNavLink link={link} xstyle={[styles.action, xstyle]}>
      {children}
    </HeaderNavLink>
  )
}
