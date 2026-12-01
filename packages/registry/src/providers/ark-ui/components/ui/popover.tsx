"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { Popover as PopoverPrimitive } from "@ark-ui/react/popover"
import { Portal, type PortalProps } from "@ark-ui/react/portal"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const styles = stylex.create({
  positioner: {
    maxInlineSize: "var(--available-width)",
    transitionProperty: "top, left, right, bottom, transform",
    zIndex: 50,
    "[data-instant]": { transitionProperty: "none" },
  },
  popup: {
    "[hidden]": { display: "none" },
    borderRadius: tokens["--radius"],
    backgroundClip: "padding-box",
    boxSizing: "border-box",
    backgroundColor: tokens["--popover"],
    borderColor: tokens["--border"],
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: tokens["--shadow-md"],
    color: tokens["--popover-foreground"],
    display: "flex",
    maxInlineSize: "var(--available-width)",
    minInlineSize: 0,
    overflowWrap: "anywhere",
    outline: "none",
    position: "relative",
    transformOrigin: "var(--transform-origin)",
    animationDuration: "150ms",
    transitionDuration: "150ms",
    transitionProperty: "scale, opacity",
    "[data-instant]": { animationDuration: "0ms", transitionDuration: "0ms" },
    "[data-state=closed]": {
      animationName: fadeOut,
      scale: 0.98,
    },
    "@starting-style": { opacity: 0, scale: 0.98 },
  },
  tooltipPopup: {
    borderRadius: tokens["--radius"],
    boxShadow: tokens["--shadow-sm"],
    fontSize: "0.75rem",
    inlineSize: "fit-content",
    textWrap: "balance",
  },
  viewport: {
    "--viewport-inline-padding": {
      default: "1rem",
      ':has([data-slot="calendar"])': "0.5rem",
    },
    boxSizing: "border-box",
    maxBlockSize: "var(--available-height)",
    minInlineSize: 0,
    overflow: "clip",
    paddingBlock: {
      default: "1rem",
      ':has([data-slot="calendar"])': "0.5rem",
    },
    paddingInline: "var(--viewport-inline-padding)",
    position: "relative",
    inlineSize: "100%",
  },
  scrollable: {
    overflowY: "auto",
  },
  tooltipViewport: {
    "--viewport-inline-padding": {
      default: "0.5rem",
      ':has([data-slot="calendar"])': "0.5rem",
    },
    paddingBlock: "0.25rem",
  },
  title: { fontSize: "1.125rem", fontWeight: 600, lineHeight: 1 },
  description: { color: tokens["--muted-foreground"], fontSize: "0.875rem" },
})

const defaultPositioning = { gutter: 4 } satisfies NonNullable<
  PopoverPrimitive.RootProps["positioning"]
>

function resolvePositioning(
  positioning: PopoverPrimitive.RootProps["positioning"],
) {
  return positioning
    ? { ...defaultPositioning, ...positioning }
    : defaultPositioning
}

export function Popover({ positioning, ...props }: PopoverPrimitive.RootProps) {
  return (
    <PopoverPrimitive.Root
      positioning={resolvePositioning(positioning)}
      {...props}
    />
  )
}

export function PopoverTrigger({
  xstyle: consumerXstyle,
  className,
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof PopoverPrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <PopoverPrimitive.Trigger
      data-slot="popover-trigger"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    >
      {children}
    </PopoverPrimitive.Trigger>
  )
}

export function PopoverPopup({
  xstyle: consumerXstyle,
  children,
  asChild,
  className,
  tooltipStyle = false,
  portalProps,
  instant = false,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof PopoverPrimitive.Content>,
  {
    portalProps?: PortalProps
    tooltipStyle?: boolean
    instant?: boolean
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <Portal {...portalProps}>
      <PopoverPrimitive.Positioner
        {...stylex.props(styles.positioner)}
        data-instant={instant || undefined}
        data-slot="popover-positioner"
      >
        <PopoverPrimitive.Content
          asChild={asChild}
          data-instant={instant || undefined}
          data-slot="popover-popup"
          {...mergeStylexProps(
            stylexProps(
              className,
              styles.popup,
              tooltipStyle && styles.tooltipPopup,
              xstyle,
            ),
            props,
          )}
        >
          {asChild ? (
            children
          ) : (
            <ark.div
              {...stylex.props(
                styles.viewport,
                tooltipStyle ? styles.tooltipViewport : styles.scrollable,
              )}
              data-slot="popover-viewport"
            >
              {children}
            </ark.div>
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Positioner>
    </Portal>
  )
}

export function PopoverClose({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof PopoverPrimitive.CloseTrigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <PopoverPrimitive.CloseTrigger
      data-slot="popover-close"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function PopoverTitle({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof PopoverPrimitive.Title>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      {...mergeStylexProps(stylexProps(className, styles.title, xstyle), props)}
    />
  )
}

export function PopoverDescription({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof PopoverPrimitive.Description>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      {...mergeStylexProps(
        stylexProps(className, styles.description, xstyle),
        props,
      )}
    />
  )
}

export { PopoverPrimitive, PopoverPopup as PopoverContent }
