import type { ReactNode } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

export const sidebarLayoutStyles = stylex.create({
  picker: {
    fontSize: "0.75rem",
    minBlockSize: 0,
    blockSize: "1.5rem",
    backgroundColor: "transparent",
    borderWidth: 0,
    paddingInlineStart: 0,
  },
  scroll: {
    minBlockSize: 0,
    flex: "1 1 0",
    overflowY: "auto",
    overflowX: "hidden",
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    inlineSize: "100%",
    minInlineSize: 0,
    minBlockSize: "2rem",
    paddingInline: "0.5rem",
    backgroundColor: {
      default: "transparent",
      ":hover": tokens["--sidebar-accent"],
    },
    color: tokens["--sidebar-foreground"],
    borderWidth: 0,
    borderRadius: tokens["--radius-sm"],
    textAlign: "start",
    fontSize: "0.875rem",
    cursor: "pointer",
  },
  chevron: { marginInlineStart: "auto", flexShrink: 0 },
})

const styles = stylex.create({
  identity: {
    flexDirection: "row",
    alignItems: "center",
    gap: "0.625rem",
    padding: "0.5rem",
    overflow: "hidden",
  },
  badge: {
    flexShrink: 0,
    inlineSize: "2rem",
    blockSize: "2rem",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens["--sidebar-primary"],
    color: tokens["--sidebar-primary-foreground"],
    borderRadius: tokens["--radius-sm"],
  },
  identityText: { gap: 0, whiteSpace: "nowrap" },
  brandName: { fontSize: "0.875rem", fontWeight: 600 },
  brandDetail: { fontSize: "0.75rem", color: tokens["--muted-foreground"] },
  workspace: {
    display: "flex",
    flexDirection: "column",
    flex: "1 1 0",
    minInlineSize: 0,
    minBlockSize: 0,
    overflow: "hidden",
    gap: 0,
    backgroundColor: tokens["--background"],
  },
  inset: {
    margin: "0.5rem",
    borderRadius: tokens["--radius"],
    border: `1px solid ${tokens["--border"]}`,
  },
  hiddenHeader: {
    position: "absolute",
    height: 1,
    width: 1,
    overflow: "hidden",
    clipPath: "inset(50%)",
  },
  header: {
    position: "sticky",
    insetBlockStart: 0,
    zIndex: 1,
    backgroundColor: tokens["--background"],
    flexDirection: "row",
    alignItems: "center",
    minBlockSize: "3.5rem",
    paddingInline: "1rem",
    gap: "0.75rem",
    flexShrink: 0,
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
  },
  trail: {
    display: { default: "none", "@media (min-width: 48rem)": "inline" },
    color: tokens["--muted-foreground"],
    fontSize: "0.875rem",
  },
  actions: { marginInlineStart: "auto" },
  content: { minBlockSize: 0, overflowY: "auto", padding: "1rem", flexGrow: 1 },
  panels: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0,1fr)",
      "@media (min-width: 48rem)": "repeat(3,minmax(0,1fr))",
    },
  },
  calendar: {
    gridTemplateColumns: {
      default: "repeat(2,minmax(0,1fr))",
      "@media (min-width: 48rem)": "repeat(5,minmax(0,1fr))",
    },
  },
  tile: {
    borderRadius: tokens["--radius"],
    backgroundColor: tokens["--muted"],
  },
  card: { aspectRatio: "16/9" },
  square: { aspectRatio: "1" },
  row: { blockSize: "3rem" },
  canvas: { minBlockSize: "14rem", flexGrow: 1 },
  document: {
    maxInlineSize: "48rem",
    inlineSize: "100%",
    marginInline: "auto",
  },
  lead: { blockSize: "6rem" },
})

type Layout = "overview" | "feed" | "calendar" | "document" | "settings"

const counts = {
  overview: 3,
  feed: 24,
  calendar: 20,
  document: 1,
  settings: 10,
}

export function SidebarWorkspace({
  layout = "overview",
  title,
  trail,
  trigger,
  actions,
  children,
  inset = false,
  hideHeader = false,
}: {
  layout?: Layout
  title: ReactNode
  trail?: string
  trigger?: ReactNode
  actions?: ReactNode
  children?: ReactNode
  hideHeader?: boolean
  inset?: boolean
}) {
  const grid = layout === "overview" || layout === "calendar"

  return (
    <section
      aria-label="Workspace"
      {...stylex.props(styles.workspace, inset && styles.inset)}
    >
      <Stack xstyle={[styles.header, hideHeader && styles.hiddenHeader]}>
        {trigger}
        {trail && <Text xstyle={styles.trail}>{trail} /</Text>}
        {title}
        {actions && <Stack xstyle={styles.actions}>{actions}</Stack>}
      </Stack>
      <Stack
        tabIndex={0}
        xstyle={[styles.content, layout === "document" && styles.document]}
      >
        {children ?? (
          <>
            <Stack
              aria-hidden="true"
              xstyle={[
                grid && styles.panels,
                layout === "calendar" && styles.calendar,
              ]}
            >
              {Array.from({ length: counts[layout] }, (_, index) => (
                <Stack
                  key={index}
                  xstyle={[
                    styles.tile,
                    layout === "overview" || layout === "settings"
                      ? styles.card
                      : layout === "calendar"
                        ? styles.square
                        : layout === "document"
                          ? styles.lead
                          : styles.row,
                  ]}
                />
              ))}
            </Stack>
            {(layout === "overview" || layout === "document") && (
              <Stack aria-hidden="true" xstyle={[styles.tile, styles.canvas]} />
            )}
          </>
        )}
      </Stack>
    </section>
  )
}

export function SidebarIdentity({
  icon,
  name,
  detail,
}: {
  icon: ReactNode
  name: string
  detail: ReactNode
}) {
  return (
    <Stack xstyle={styles.identity}>
      <Stack aria-hidden="true" xstyle={styles.badge}>
        {icon}
      </Stack>
      <Stack xstyle={styles.identityText}>
        <Text xstyle={styles.brandName}>{name}</Text>
        <Text xstyle={styles.brandDetail}>{detail}</Text>
      </Stack>
    </Stack>
  )
}
