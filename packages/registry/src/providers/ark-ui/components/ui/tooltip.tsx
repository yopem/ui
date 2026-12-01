"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { Portal, type PortalProps } from "@ark-ui/react/portal"
import { Tooltip as TooltipPrimitive } from "@ark-ui/react/tooltip"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const styles = stylex.create({
  positioner: {
    maxInlineSize: "var(--available-width)",
    zIndex: 50,
  },
  popup: {
    "[hidden]": { display: "none" },
    backgroundClip: "padding-box",
    boxSizing: "border-box",
    backgroundColor: tokens["--popover"],
    borderColor: tokens["--card-border"],
    borderRadius: tokens["--radius-sm"],
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: tokens["--shadow-md"],
    color: tokens["--popover-foreground"],
    display: "flex",
    fontSize: "0.875rem",
    maxInlineSize: "var(--available-width)",
    minInlineSize: 0,
    overflowWrap: "anywhere",
    position: "relative",
    textWrap: "balance",
    transformOrigin: "var(--transform-origin)",
    animationDuration: "150ms",
    transitionDuration: "150ms",
    transitionProperty: "scale, opacity",
    "[data-state=closed]": {
      animationName: fadeOut,
      scale: 0.98,
    },
    "[data-instant]": { animationDuration: "0ms", transitionDuration: "0ms" },
    "@starting-style": { opacity: 0, scale: 0.98 },
  },
  arrow: {
    "--arrow-background": tokens["--popover"],
    "--arrow-size": "0.625rem",
  },
  arrowTip: {
    borderTop: `1px solid ${tokens["--card-border"]}`,
    borderLeft: `1px solid ${tokens["--card-border"]}`,
  },
  viewport: {
    minInlineSize: 0,
    paddingBlock: "0.375rem",
    paddingInline: "0.75rem",
  },
})

const defaultPositioning = { gutter: 4 } satisfies NonNullable<
  TooltipPrimitive.RootProps["positioning"]
>

function resolvePositioning(
  positioning: TooltipPrimitive.RootProps["positioning"],
) {
  return positioning
    ? { ...defaultPositioning, ...positioning }
    : defaultPositioning
}

export function Tooltip({ positioning, ...props }: TooltipPrimitive.RootProps) {
  return (
    <TooltipPrimitive.Root
      positioning={resolvePositioning(positioning)}
      {...props}
    />
  )
}

export function TooltipTrigger({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof TooltipPrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function TooltipPopup({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  portalProps,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof TooltipPrimitive.Content>,
  {
    portalProps?: PortalProps
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <Portal {...portalProps}>
      <TooltipPrimitive.Positioner
        {...stylex.props(styles.positioner)}
        data-slot="tooltip-positioner"
      >
        <TooltipPrimitive.Content
          asChild={asChild}
          data-slot="tooltip-popup"
          {...mergeStylexProps(
            stylexProps(className, styles.popup, xstyle),
            props,
          )}
        >
          {asChild ? (
            children
          ) : (
            <>
              <TooltipPrimitive.Arrow
                aria-hidden="true"
                data-slot="tooltip-arrow"
                {...stylex.props(styles.arrow)}
              >
                <TooltipPrimitive.ArrowTip {...stylex.props(styles.arrowTip)} />
              </TooltipPrimitive.Arrow>
              <ark.div
                {...stylex.props(styles.viewport)}
                data-slot="tooltip-viewport"
              >
                {children}
              </ark.div>
            </>
          )}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Positioner>
    </Portal>
  )
}

export { TooltipPrimitive, TooltipPopup as TooltipContent }
