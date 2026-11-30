"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ReactNode } from "react"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import {
  Dialog as DialogPrimitive,
  useDialogContext,
} from "@ark-ui/react/dialog"
import { Portal, type PortalProps } from "@ark-ui/react/portal"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import { ScrollArea } from "@registry/providers/ark-ui/components/ui/scroll-area"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { XIcon } from "lucide-react"
import { useId } from "react"

const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const styles = stylex.create({
  closeIcon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
    opacity: 0.8,
  },
  backdrop: {
    backdropFilter: "blur(4px)",
    backgroundColor: tokens["--overlay-backdrop"],
    inset: 0,
    position: "fixed",
    transitionDuration: "200ms",
    transitionProperty: "opacity",
    zIndex: 50,
    "[data-state=closed]": {
      animationName: fadeOut,
      animationDuration: "200ms",
    },
    "@starting-style": { opacity: 0 },
  },
  viewport: {
    display: "grid",
    gridTemplateRows: "1fr minmax(0, auto) 3fr",
    inset: 0,
    justifyItems: "center",
    padding: "1rem",
    position: "fixed",
    zIndex: 50,
  },
  viewportBottomMobile: {
    "@media (max-width: 639px)": {
      gridTemplateRows: "1fr minmax(0, auto)",
      padding: 0,
      paddingBlockStart: "3rem",
    },
  },
  popup: {
    "[hidden]": { display: "none" },
    backgroundClip: "padding-box",
    backgroundColor: tokens["--overlay-shell"],
    borderColor: tokens["--card-border"],
    borderRadius: "var(--radius)",
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: tokens["--shadow-md"],
    color: tokens["--card-foreground"],
    display: "flex",
    flexDirection: "column",
    gridRowStart: 2,
    inlineSize: "100%",
    maxBlockSize: "100%",
    maxInlineSize: "32rem",
    minBlockSize: 0,
    padding: "0.25rem",

    outline: "none",
    position: "relative",
    transformOrigin: "center",
    transitionDuration: "200ms",
    transitionProperty: "scale, opacity, translate",
    transitionTimingFunction: "ease-in-out",
    willChange: "transform",
    "[data-state=closed]": {
      animationName: fadeOut,
      animationDuration: "200ms",
    },
    "@starting-style": { opacity: 0 },
    "@media (min-width: 640px)": {
      "[data-state=closed]": { scale: 0.98 },
      "@starting-style": { scale: 0.98 },
    },
  },
  popupBottomMobile: {
    "@media (max-width: 639px)": {
      borderBlockEndWidth: 0,
      borderInlineWidth: 0,
      borderRadius: 0,
      maxInlineSize: "none",
      transformOrigin: "bottom",
      "[data-state=closed]": { translate: "0 1rem" },
      "@starting-style": { translate: "0 1rem" },
    },
  },
  close: {
    insetBlockStart: "0.125rem",
    insetInlineEnd: "0.125rem",
    position: "absolute",
  },
  surface: {
    backgroundColor: tokens["--card"],
    borderRadius: "var(--radius-sm)",
    display: "flex",
    flexDirection: "column",
    gap: "inherit",
    minBlockSize: 0,
    overflowX: "hidden",
    overflowY: "auto",
  },
  frameTitle: {
    alignItems: "center",
    color: tokens["--muted-foreground"],
    display: "flex",
    flexShrink: 0,
    fontSize: "0.875rem",
    minBlockSize: "2.5rem",
    paddingInline: "0.75rem 2.75rem",
  },
  header: {
    paddingBlockEnd: {
      default: null,
      ':is(:is([data-slot="dialog-surface"], [data-slot="sheet-popup"], [data-slot="drawer-popup"]):has([data-slot$="panel"]) > [data-slot="dialog-header"])':
        "0.75rem",
      "@media (max-width: 639px)": "1rem",
    },
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    padding: "1.5rem",
  },
  footer: {
    display: "flex",
    flexDirection: "column-reverse",
    gap: "0.5rem",
    paddingInline: "1.5rem",
    "@media (min-width: 640px)": {
      borderEndEndRadius: "calc(var(--radius) - 1px)",
      borderEndStartRadius: "calc(var(--radius) - 1px)",
      flexDirection: "row",
      justifyContent: "flex-end",
    },
  },
  footerDefault: {
    paddingBlock: "1rem",
  },
  footerBare: {
    paddingBlockStart: {
      default: "1rem",
      ':is(:is([data-slot="dialog-surface"], [data-slot="sheet-popup"], [data-slot="drawer-popup"]):has([data-slot$="panel"]) [data-slot="dialog-footer"])':
        "0.75rem",
    },
    paddingBlockEnd: "1.5rem",
  },
  title: {
    fontFamily: tokens["--font-heading"],
    fontSize: "1.25rem",
    fontWeight: 400,
    lineHeight: 1.25,
  },
  description: { color: tokens["--muted-foreground"], fontSize: "0.875rem" },
  panelScrollArea: { minBlockSize: "2.75rem" },
  panel: {
    paddingBlockStart: {
      default: null,
      ':is(:is([data-slot="dialog-popup"], [data-slot="sheet-popup"], [data-slot="drawer-popup"]):has([data-slot$="header"]) [data-slot="dialog-panel"])':
        "0.25rem",
    },
    paddingBlockEnd: {
      default: null,
      ':is(:is([data-slot="dialog-popup"], [data-slot="sheet-popup"], [data-slot="drawer-popup"]):has([data-slot$="footer"][data-variant="bare"]) [data-slot="dialog-panel"])':
        "0.25rem",
    },
    padding: "1.5rem",
  },
})

export const Dialog: typeof DialogPrimitive.Root = DialogPrimitive.Root

export const DialogPortal: typeof Portal = Portal

export function DialogTrigger({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DialogPrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function DialogClose({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DialogPrimitive.CloseTrigger>>) {
  const id = useId()
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DialogPrimitive.CloseTrigger
      id={id}
      data-slot="dialog-close"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function DialogBackdrop({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DialogPrimitive.Backdrop>>) {
  const props = restProps
  const xstyle = consumerXstyle
  const dialog = useDialogContext()

  if (!dialog.getContentProps()["aria-modal"]) return null

  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-backdrop"
      {...mergeStylexProps(
        stylexProps(className, styles.backdrop, xstyle),
        props,
      )}
    />
  )
}

export function DialogViewport({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DialogPrimitive.Positioner>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DialogPrimitive.Positioner
      data-slot="dialog-viewport"
      {...mergeStylexProps(
        stylexProps(className, styles.viewport, xstyle),
        props,
      )}
    />
  )
}

export function DialogPopup({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  showCloseButton = true,
  bottomStickOnMobile = true,
  frameTitle,
  closeProps,
  portalProps,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof DialogPrimitive.Content>,
  {
    showCloseButton?: boolean
    bottomStickOnMobile?: boolean
    frameTitle?: ReactNode
    closeProps?: ComponentProps<typeof DialogPrimitive.CloseTrigger>
    portalProps?: PortalProps
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DialogPortal {...portalProps}>
      <DialogBackdrop />
      <DialogViewport
        className={
          stylex.props(bottomStickOnMobile && styles.viewportBottomMobile)
            .className
        }
      >
        <DialogPrimitive.Content
          asChild={asChild}
          data-slot="dialog-popup"
          {...mergeStylexProps(
            stylexProps(
              className,
              styles.popup,
              bottomStickOnMobile && styles.popupBottomMobile,
              xstyle,
            ),
            props,
          )}
        >
          {asChild ? (
            children
          ) : (
            <>
              <div {...stylex.props(styles.frameTitle)}>{frameTitle}</div>
              <div data-slot="dialog-surface" {...stylex.props(styles.surface)}>
                {children}
              </div>
              {showCloseButton ? (
                <DialogPrimitive.CloseTrigger
                  aria-label="Close"
                  {...mergeStylexProps(
                    stylex.props(closeProps?.asChild && styles.close),
                    closeProps ?? {},
                  )}
                  asChild
                >
                  {closeProps?.asChild ? (
                    closeProps.children
                  ) : (
                    <Button size="icon" variant="ghost" xstyle={styles.close}>
                      {closeProps?.children ?? (
                        <XIcon {...stylex.props(styles.closeIcon)} />
                      )}
                    </Button>
                  )}
                </DialogPrimitive.CloseTrigger>
              ) : null}
            </>
          )}
        </DialogPrimitive.Content>
      </DialogViewport>
    </DialogPortal>
  )
}

export function DialogHeader({
  xstyle: consumerXstyle,
  className,
  asChild,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.div>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.header, xstyle),
    "data-slot": "dialog-header",
  }

  return (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DialogFooter({
  xstyle: consumerXstyle,
  className,
  variant = "default",
  asChild,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.div>,
  {
    variant?: "default" | "bare"
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(
      className,
      styles.footer,
      variant === "default" ? styles.footerDefault : styles.footerBare,
      xstyle,
    ),
    "data-slot": "dialog-footer",
    "data-variant": variant,
  }

  return (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DialogTitle({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DialogPrimitive.Title>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      {...mergeStylexProps(stylexProps(className, styles.title, xstyle), props)}
    />
  )
}

export function DialogDescription({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DialogPrimitive.Description>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      {...mergeStylexProps(
        stylexProps(className, styles.description, xstyle),
        props,
      )}
    />
  )
}

export function DialogPanel({
  xstyle: consumerXstyle,
  className,
  scrollFade = true,
  asChild,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.div>,
  { scrollFade?: boolean }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.panel, xstyle),
    "data-slot": "dialog-panel",
  }

  const content = (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )

  return (
    <ScrollArea
      overscrollContain
      scrollFade={scrollFade}
      xstyle={styles.panelScrollArea}
    >
      {content}
    </ScrollArea>
  )
}

export {
  DialogPrimitive,
  DialogBackdrop as DialogOverlay,
  DialogPopup as DialogContent,
}
