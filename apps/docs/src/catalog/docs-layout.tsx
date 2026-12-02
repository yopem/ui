import type { ReactNode } from "react"

import { BrandLogo } from "@registry/components/ui/brand-logo"
import { Grid } from "@registry/components/ui/grid"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import {
  Dialog,
  DialogDescription,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@registry/providers/base-ui/components/ui/dialog"
import { Link as UiLink } from "@registry/providers/base-ui/components/ui/link"
import { ThemeToggle } from "@registry/providers/base-ui/components/ui/theme-switcher"
import { tokens } from "@registry/styles/tokens.stylex"
import { RiGithubFill } from "@remixicon/react"
import * as stylex from "@stylexjs/stylex"
import { MenuIcon } from "lucide-react"
import { useRef, useState } from "react"

import { useHydrated } from "@/hooks/use-hydrated"

import { DocsNavigation } from "./docs-navigation"
import { takeDocsNavigationFocus } from "./docs-navigation-focus"
import { DocsProviders } from "./docs-providers"
import { GlobalSearch } from "./global-search"
import { getNavigationGroups } from "./navigation"
import { providerFromPath } from "./provider"

const primitiveStyles = stylex.create({
  box: {
    backgroundColor: tokens["--background"],
    color: tokens["--foreground"],
    fontFamily: tokens["--font-sans"],
    minBlockSize: "100dvh",
    fontSize: "0.875rem",
    lineHeight: 1.5,
  },
  uiLink: {
    position: "fixed",
    insetBlockStart: "0.5rem",
    insetInlineStart: "1rem",
    zIndex: 60,
    padding: "0.75rem 1rem",
    backgroundColor: tokens["--primary"],
    color: tokens["--primary-foreground"],
    borderRadius: tokens["--radius"],
    transform: {
      default: "translateY(-200%)",
      ":is(:focus, [data-focus])": "translateY(0)",
    },
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    blockSize: "4.5rem",
    paddingInline: {
      default: "2.5rem",
      "@media (max-width: 767.98px)": "1rem",
    },
    backgroundColor: tokens["--background"],
    position: "sticky",
    insetBlockStart: "calc(var(--spacing) * 0)",
    zIndex: 20,
  },
  openNavigation: {
    display: { default: "none", "@media (max-width: 767.98px)": "inline-flex" },
  },
  dialogPopup: {
    paddingBlock: "1.5rem",
    paddingInline: "1.5rem",
    gap: "1rem",
    maxBlockSize: "min(42rem, 85dvh)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: {
      default: "14rem minmax(0, 1fr)",
      "@media (max-width: 767.98px)": "minmax(0, 1fr)",
    },
    maxInlineSize: "100rem",
    marginInline: "auto",
  },
  navigationGrid: {
    gap: { default: "0.5rem", "@media (max-width: 767.98px)": 0 },
    paddingInlineEnd: { default: "0.5rem", "@media (max-width: 767.98px)": 0 },
    paddingBlockEnd: { default: "0.5rem", "@media (max-width: 767.98px)": 0 },
  },
  fullWidth: { gridTemplateColumns: "minmax(0, 1fr)" },
  aside: {
    display: { default: "flex", "@media (max-width: 767.98px)": "none" },
    flexDirection: "column",
    blockSize: "calc(100dvh - 4.5rem)",
    backgroundColor: tokens["--background"],
    position: "sticky",
    insetBlockStart: "4.5rem",
  },
  main: { outline: "none", backgroundColor: tokens["--background"] },
  insetMain: {
    borderRadius: {
      default: tokens["--radius"],
      "@media (max-width: 767.98px)": 0,
    },
  },
})

export function DocumentationLayout({
  children,
  navigation = true,
  pathname: pagePath,
}: {
  children: ReactNode
  navigation?: boolean
  pathname: string
}) {
  const pathname = pagePath.replace(/\/+$/, "") || "/"
  const provider = providerFromPath(pathname)

  const navigationPages = getNavigationGroups(provider).flatMap(
    (group) => group.pages,
  )

  const pageIndex = navigationPages.findIndex((page) => page.url === pathname)

  const previous = navigationPages[pageIndex - 1]
  const next = navigationPages[pageIndex + 1]
  const hydrated = useHydrated()
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileTriggerRef = useRef<HTMLButtonElement>(null)

  const handleNavigate = useEventCallback(() => {
    return setMobileOpen(false)
  })

  const restoreNavigationFocus = useEventCallback(
    (layout: HTMLDivElement | null) => {
      if (
        !layout ||
        !takeDocsNavigationFocus() ||
        document.activeElement !== document.body
      )
        return

      const mobileTrigger = mobileTriggerRef.current

      if (mobileTrigger?.getClientRects().length) {
        mobileTrigger.focus({ preventScroll: true })

        return
      }

      layout
        .querySelector<HTMLAnchorElement>(
          '[data-docs-sidebar] a[aria-current="page"]',
        )
        ?.focus()
    },
  )

  const layout = (
    <Box
      ref={hydrated ? restoreNavigationFocus : undefined}
      xstyle={primitiveStyles.box}
    >
      <UiLink href="#docs-content" xstyle={primitiveStyles.uiLink}>
        Skip to content
      </UiLink>
      <Box render={<header />} xstyle={primitiveStyles.header}>
        <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                ref={mobileTriggerRef}
                aria-label="Open navigation"
                disabled={!hydrated}
                xstyle={primitiveStyles.openNavigation}
              />
            }
          >
            <MenuIcon size={20} />
          </DialogTrigger>
          <DialogPopup
            xstyle={primitiveStyles.dialogPopup}
            finalFocus={mobileTriggerRef}
            bottomStickOnMobile={false}
          >
            <DialogTitle>Documentation</DialogTitle>
            <DialogDescription>
              Browse guides, components, and previews.
            </DialogDescription>
            <DocsNavigation pathname={pathname} onNavigate={handleNavigate} />
          </DialogPopup>
        </Dialog>
        <a href="/" {...stylex.props(styles.brand)}>
          <BrandLogo />
          UI
        </a>
        <GlobalSearch provider={provider} />
        <ThemeToggle />
        <Button
          variant="ghost"
          size="icon"
          title="GitHub"
          render={
            <a
              href="https://github.com/yopem/ui"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <RiGithubFill aria-hidden size={20} />
        </Button>
      </Box>
      <Grid
        xstyle={[
          primitiveStyles.grid,
          navigation && primitiveStyles.navigationGrid,
          !navigation && primitiveStyles.fullWidth,
        ]}
      >
        {navigation ? (
          <Box
            render={<aside />}
            data-docs-sidebar=""
            xstyle={primitiveStyles.aside}
          >
            <DocsNavigation pathname={pathname} />
          </Box>
        ) : null}
        <Box
          render={<main />}
          id="docs-content"
          tabIndex={-1}
          xstyle={[
            primitiveStyles.main,
            navigation && primitiveStyles.insetMain,
          ]}
        >
          {children}
          {navigation && pageIndex >= 0 ? (
            <Box
              render={<nav />}
              aria-label="Documentation pages"
              xstyle={styles.pageNavigation}
            >
              {previous ? (
                <a
                  href={previous.url}
                  rel="prev"
                  {...stylex.props(styles.pageLink)}
                >
                  Previous: {previous.name}
                </a>
              ) : (
                <Box />
              )}
              {next ? (
                <a
                  href={next.url}
                  rel="next"
                  {...stylex.props(styles.pageLink)}
                >
                  Next: {next.name}
                </a>
              ) : null}
            </Box>
          ) : null}
        </Box>
      </Grid>
    </Box>
  )

  return <DocsProviders>{layout}</DocsProviders>
}

const styles = stylex.create({
  pageNavigation: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "1rem",
    maxInlineSize: "72rem",
    marginInline: "auto",
    paddingBlock: "1rem 3rem",
    paddingInline: {
      default: "2.5rem",
      "@media (max-width: 767.98px)": "1.25rem",
    },
  },
  pageLink: {
    color: tokens["--accent-foreground"],
    textDecoration: "none",
    padding: "0.75rem",
    borderRadius: tokens["--radius"],
    ":hover": { backgroundColor: tokens["--accent"] },
    ":focus-visible": {
      outline: `2px solid ${tokens["--ring"]}`,
      outlineOffset: 2,
    },
  },
  brand: {
    alignItems: "center",
    color: tokens["--foreground"],
    display: "inline-flex",
    gap: "0.5rem",
    fontFamily: tokens["--font-heading"],
    fontWeight: 500,
    fontSize: "1.125rem",
    letterSpacing: "-0.02em",
    textDecoration: "none",
    whiteSpace: "nowrap",
    ":focus-visible": {
      outlineColor: tokens["--ring"],
      outlineStyle: "solid",
      outlineWidth: 2,
      outlineOffset: 4,
    },
  },
})
