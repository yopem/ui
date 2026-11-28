"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Tabs as TabsPrimitive } from "@ark-ui/react/tabs"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { themeMarker, tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { createContext, useContext } from "react"

type TabsVariant = "default" | "underline"

type TabsSize = "default" | "lg" | "sm"

const TabsListContext = createContext<TabsSize>("default")

export const tabsSlotStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
  },
  itemIcon: { marginInline: "-0.125rem" },
})

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    "[data-orientation=vertical]": { flexDirection: "row" },
  },
  list: {
    alignItems: "center",
    color: tokens["--muted-foreground"],
    display: "flex",
    inlineSize: "fit-content",
    justifyContent: "center",
    position: "relative",
    zIndex: 0,
    "[data-orientation=vertical]": { flexDirection: "column" },
  },
  listDefault: {
    backgroundColor: tokens["--muted"],
    borderRadius: tokens["--radius"],
    columnGap: "0.25rem",
    color: tokens["--muted-foreground"],
    padding: "0.25rem",
  },
  listUnderline: {
    columnGap: "0.125rem",
    "[data-orientation=horizontal]": { paddingBlock: "0.25rem" },
    "[data-orientation=vertical]": { paddingInline: "0.25rem" },
  },
  indicator: {
    blockSize: "var(--height)",
    inlineSize: "var(--width)",
    position: "absolute",
    insetBlockStart: "var(--top)",
    insetInlineStart: "var(--left)",
    transitionDuration: "200ms",
    transitionProperty: "width, translate",
    transitionTimingFunction: "ease-in-out",
  },
  indicatorDefault: {
    backgroundColor: {
      default: tokens["--background"],
      [stylex.when.ancestor('[data-theme="dark"]', themeMarker)]:
        tokens["--input"],
    },
    borderRadius: tokens["--radius"],
    boxShadow: tokens["--shadow-sm"],
    zIndex: -1,
  },
  indicatorUnderline: {
    backgroundColor: tokens["--accent-solid"],
    zIndex: 10,
    "[data-orientation=horizontal]": {
      blockSize: "0.125rem",
      insetBlockEnd: 0,
      insetBlockStart: "auto",
    },
    "[data-orientation=vertical]": {
      inlineSize: "0.125rem",
      insetInlineStart: 0,
    },
  },
  tab: {
    backgroundColor: {
      default: null,
      ':is([data-slot="tabs-list"] > [data-slot="tabs-tab"]:hover)':
        tokens["--accent"],
    },
    alignItems: "center",
    borderColor: "transparent",
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    cursor: "pointer",
    display: "flex",
    flexGrow: 1,
    flexShrink: 0,
    fontSize: {
      default: "1rem",
      "@media (min-width: 640px)": "0.875rem",
    },
    fontWeight: 500,
    gap: "0.375rem",
    justifyContent: {
      default: "center",
      "[data-orientation=vertical]": "flex-start",
    },
    outline: "none",
    position: "relative",
    transitionProperty: "color, background-color, box-shadow",
    whiteSpace: "nowrap",
    color: {
      default: null,
      ":hover": tokens["--muted-foreground"],
      "[data-selected]": tokens["--accent-foreground"],
    },
    boxShadow: {
      default: null,
      ":focus-visible": `0 0 0 2px ${tokens["--ring"]}`,
    },
    opacity: {
      default: null,
      "[data-disabled]": 0.64,
    },
    pointerEvents: {
      default: null,
      "[data-disabled]": "none",
    },
    inlineSize: {
      default: null,
      "[data-orientation=vertical]": "100%",
    },
  },
  tabDefault: {
    blockSize: { default: "2.125rem", "@media (min-width: 640px)": "1.875rem" },
    paddingInline: "calc(0.625rem - 1px)",
  },
  tabLarge: {
    blockSize: { default: "2.375rem", "@media (min-width: 640px)": "2.125rem" },
    paddingInline: "calc(0.75rem - 1px)",
  },
  tabSmall: {
    blockSize: { default: "1.875rem", "@media (min-width: 640px)": "1.625rem" },
    paddingInline: "calc(0.5rem - 1px)",
  },
  panel: { flex: 1, outline: "none" },
})

const sizeStyles = {
  default: styles.tabDefault,
  lg: styles.tabLarge,
  sm: styles.tabSmall,
} as const

export function Tabs({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof TabsPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      {...mergeStylexProps(stylexProps(className, styles.root, xstyle), props)}
    />
  )
}

export function TabsList({
  xstyle: consumerXstyle,
  variant = "default",
  size = "default",
  className,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof TabsPrimitive.List>,
  {
    size?: TabsSize
    variant?: TabsVariant
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <TabsListContext.Provider value={size}>
      <TabsPrimitive.List
        asChild={asChild}
        data-size={size}
        data-slot="tabs-list"
        {...mergeStylexProps(
          stylexProps(
            className,
            styles.list,
            variant === "default" ? styles.listDefault : styles.listUnderline,
            xstyle,
          ),
          props,
        )}
      >
        {asChild ? (
          children
        ) : (
          <>
            {children}
            <TabsPrimitive.Indicator
              {...stylex.props(
                styles.indicator,
                variant === "underline"
                  ? styles.indicatorUnderline
                  : styles.indicatorDefault,
              )}
              data-slot="tab-indicator"
            />
          </>
        )}
      </TabsPrimitive.List>
    </TabsListContext.Provider>
  )
}

export function TabsTab({
  xstyle: consumerXstyle,
  className,
  size,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof TabsPrimitive.Trigger>,
  { size?: TabsSize }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const contextSize = useContext(TabsListContext)
  const resolvedSize = size ?? contextSize

  return (
    <TabsPrimitive.Trigger
      data-size={resolvedSize}
      data-slot="tabs-tab"
      {...mergeStylexProps(
        stylexProps(className, styles.tab, sizeStyles[resolvedSize], xstyle),
        props,
      )}
    />
  )
}

export function TabsPanel({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof TabsPrimitive.Content>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      {...mergeStylexProps(stylexProps(className, styles.panel, xstyle), props)}
    />
  )
}

export {
  TabsPrimitive,
  TabsTab as TabsTrigger,
  TabsPanel as TabsContent,
  type TabsSize,
  type TabsVariant,
}
