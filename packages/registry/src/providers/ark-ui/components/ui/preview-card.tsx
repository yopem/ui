"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { HoverCard as PreviewCardPrimitive } from "@ark-ui/react/hover-card"
import { Portal, type PortalProps } from "@ark-ui/react/portal"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const styles = stylex.create({
  positioner: { zIndex: 50, maxInlineSize: "var(--available-width)" },
  trigger: {
    color: tokens["--foreground"],
    textDecorationLine: { default: "none", ":hover": "underline" },
    textUnderlineOffset: "0.2em",
  },
  arrow: {
    "--arrow-background": tokens["--popover"],
    "--arrow-size": "0.625rem",
  },
  arrowTip: {
    borderTop: `1px solid ${tokens["--card-border"]}`,
    borderLeft: `1px solid ${tokens["--card-border"]}`,
  },
  popup: {
    "[hidden]": { display: "none" },
    backgroundClip: "padding-box",
    backgroundColor: tokens["--popover"],
    borderColor: tokens["--card-border"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: tokens["--shadow-md"],
    color: tokens["--popover-foreground"],
    display: "flex",
    fontSize: "0.875rem",
    inlineSize: "18rem",
    boxSizing: "border-box",
    maxInlineSize: "var(--available-width)",
    overflowWrap: "anywhere",
    padding: "1.5rem",
    position: "relative",
    textWrap: "balance",
    transformOrigin: "var(--transform-origin)",
    transitionDuration: "150ms",
    transitionProperty: "opacity",
    "[data-state=closed]": {
      animationName: fadeOut,
      animationDuration: "150ms",
    },
    "@starting-style": { opacity: 0 },
  },
})

const defaultPositioning = { gutter: 4 } satisfies NonNullable<
  PreviewCardPrimitive.RootProps["positioning"]
>

function resolvePositioning(
  positioning: PreviewCardPrimitive.RootProps["positioning"],
) {
  return positioning
    ? { ...defaultPositioning, ...positioning }
    : defaultPositioning
}

export function PreviewCard({
  positioning,
  ...props
}: PreviewCardPrimitive.RootProps) {
  return (
    <PreviewCardPrimitive.Root
      positioning={resolvePositioning(positioning)}
      {...props}
    />
  )
}

export function PreviewCardTrigger({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof PreviewCardPrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <PreviewCardPrimitive.Trigger
      data-slot="preview-card-trigger"
      {...mergeStylexProps(
        stylexProps(className, styles.trigger, xstyle),
        props,
      )}
    />
  )
}

export function PreviewCardPopup({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  portalProps,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof PreviewCardPrimitive.Content>,
  {
    portalProps?: PortalProps
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <Portal {...portalProps}>
      <PreviewCardPrimitive.Positioner
        {...stylex.props(styles.positioner)}
        data-slot="preview-card-positioner"
      >
        <PreviewCardPrimitive.Content
          asChild={asChild}
          data-slot="preview-card-content"
          {...mergeStylexProps(
            stylexProps(className, styles.popup, xstyle),
            props,
          )}
        >
          {asChild ? (
            children
          ) : (
            <>
              <PreviewCardPrimitive.Arrow
                aria-hidden="true"
                data-slot="preview-card-arrow"
                {...stylex.props(styles.arrow)}
              >
                <PreviewCardPrimitive.ArrowTip
                  {...stylex.props(styles.arrowTip)}
                />
              </PreviewCardPrimitive.Arrow>
              {children}
            </>
          )}
        </PreviewCardPrimitive.Content>
      </PreviewCardPrimitive.Positioner>
    </Portal>
  )
}

export {
  PreviewCardPrimitive,
  PreviewCard as HoverCard,
  PreviewCardTrigger as HoverCardTrigger,
  PreviewCardPopup as HoverCardContent,
}
