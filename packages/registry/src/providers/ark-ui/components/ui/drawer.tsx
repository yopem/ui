"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps, ReactNode } from "react"

import { ark } from "@ark-ui/react"
import { Checkbox as CheckboxPrimitive } from "@ark-ui/react/checkbox"
import {
  Drawer as DrawerPrimitive,
  useDrawerContext,
} from "@ark-ui/react/drawer"
import { Portal, type PortalProps } from "@ark-ui/react/portal"
import { RadioGroup as RadioGroupPrimitive } from "@ark-ui/react/radio-group"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import { ScrollArea } from "@registry/providers/ark-ui/components/ui/scroll-area"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ChevronRightIcon, XIcon } from "lucide-react"
import { createContext, useContext, useId } from "react"

type DrawerPosition = "right" | "left" | "top" | "bottom"

type DrawerVariant = "default" | "straight" | "inset"

const DrawerContext = createContext<DrawerPosition>("bottom")

const directionMap: Record<
  DrawerPosition,
  DrawerPrimitive.RootProps["swipeDirection"]
> = {
  bottom: "down",
  left: "start",
  right: "end",
  top: "up",
}

export const drawerSlotStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
  },
  itemIcon: { marginInline: "-0.125rem", opacity: 0.8 },
})

const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const slideOut = stylex.keyframes({
  to: { translate: "var(--closed-translate)" },
})

const styles = stylex.create({
  closeIcon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
    opacity: 0.8,
  },
  swipeArea: { position: "fixed", touchAction: "none", zIndex: 50 },
  swipeBottom: { blockSize: "2rem", bottom: 0, insetInline: 0 },
  swipeTop: { blockSize: "2rem", insetBlockStart: 0, insetInline: 0 },
  swipeLeft: { inlineSize: "2rem", insetBlock: 0, insetInlineStart: 0 },
  swipeRight: { inlineSize: "2rem", insetBlock: 0, insetInlineEnd: 0 },
  backdrop: {
    backdropFilter: "blur(4px)",
    backgroundColor: tokens["--overlay-backdrop"],
    inset: 0,
    opacity: "calc(1 - var(--drawer-swipe-progress))",
    position: "fixed",
    transitionDuration: "450ms",
    transitionProperty: "opacity",
    transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
    zIndex: 50,
    "[data-state=closed]": {
      animationDuration: "calc(var(--drawer-swipe-strength) * 400ms)",
      animationName: fadeOut,
    },
    "@starting-style": { opacity: 0 },
    "[data-swiping]": { transitionDuration: "0ms" },
  },
  viewport: {
    inset: 0,
    position: "fixed",
    zIndex: 50,
    "--bleed": "3rem",
    "--inset": "0px",
    "[hidden]": { display: "none" },
  },
  viewportBottom: {
    display: "grid",
    gridTemplateRows: "1fr minmax(0, auto)",
    paddingBlockStart: "3rem",
  },
  viewportTop: {
    display: "grid",
    gridTemplateRows: "minmax(0, auto) 1fr",
    paddingBlockEnd: "3rem",
  },
  viewportLeft: { display: "flex", justifyContent: "flex-start" },
  viewportRight: { display: "flex", justifyContent: "flex-end" },
  viewportInset: {
    paddingInline: "var(--inset)",
    "--inset": { default: "0px", "@media (min-width: 640px)": "1rem" },
  },
  viewportInsetNotBottom: { paddingBlockStart: "var(--inset)" },
  viewportInsetNotTop: { paddingBlockEnd: "var(--inset)" },
  popup: {
    "[hidden]": { display: "none" },
    backgroundClip: "padding-box",
    backgroundColor: tokens["--sidebar"],
    color: tokens["--card-foreground"],
    display: "flex",
    flexDirection: "column",
    inlineSize: "100%",
    maxBlockSize: "100%",
    minBlockSize: 0,
    paddingBlock: "0.25rem",
    paddingInline: "0.25rem",

    outline: "none",
    position: "relative",
    transitionDuration: "450ms",
    transitionProperty:
      "transform, translate, scale, box-shadow, height, background-color",
    transitionTimingFunction: "cubic-bezier(0.32, 0.72, 0, 1)",
    "--peek": "calc(1.5rem - 1px)",
    "--scale-base":
      "calc(max(0, 1 - (var(--nested-drawers) * var(--stack-step))))",
    "--scale":
      "clamp(0, calc(var(--scale-base) + (var(--stack-step) * var(--stack-progress))), 1)",
    "--shrink": "calc(1 - var(--scale))",
    "--stack-peek-offset":
      "max(0px, calc((var(--nested-drawers) - var(--stack-progress)) * var(--peek)))",
    "--stack-progress": "clamp(0, var(--drawer-swipe-progress, 0), 1)",
    "--stack-step": "0.05",
    "::before": {
      content: '""',
      inset: 0,
      pointerEvents: "none",
      position: "absolute",
    },
    "::after": {
      backgroundColor: tokens["--sidebar"],
      content: '""',
      pointerEvents: "none",
      position: "absolute",
    },
    "[data-state=closed]": {
      animationDuration: "calc(var(--drawer-swipe-strength) * 400ms)",
      animationName: slideOut,
      boxShadow: "none",
    },
    "[data-nested-drawer-open]": { overflow: "hidden" },
    "@starting-style": { boxShadow: "none" },
    "[data-swiping]": { userSelect: "none" },
  },
  popupBottom: {
    "--closed-translate":
      "0 calc(100% + env(safe-area-inset-bottom, 0px) + var(--inset))",
    borderBlockStartColor: tokens["--border"],
    borderBlockStartStyle: "solid",
    borderBlockStartWidth: 1,
    gridRowStart: 2,
    marginBlockEnd:
      "calc(max(0px, calc(var(--drawer-snap-point-offset-y, 0px) + clamp(0, 1, var(--drawer-snap-point-offset-y, 0px) / 1px) * var(--drawer-swipe-movement-y, 0px))) * -1)",
    paddingBlockEnd:
      "calc(0.25rem + max(0px, calc(env(safe-area-inset-bottom, 0px) + var(--drawer-snap-point-offset-y, 0px) + clamp(0, 1, var(--drawer-snap-point-offset-y, 0px) / 1px) * var(--drawer-swipe-movement-y, 0px))))",
    transformOrigin: "50% calc(100% - var(--inset))",
    "::after": {
      blockSize: "var(--bleed)",
      insetBlockStart: "100%",
      insetInline: 0,
    },
    "[data-state=closed]": {
      marginBlockEnd: 0,
      paddingBlockEnd: 0,
    },
    "@starting-style": {
      marginBlockEnd: 0,
      paddingBlockEnd: 0,
      translate: "var(--closed-translate)",
    },
    "[data-nested-drawer-open]": {
      scale: "var(--scale)",
      translate:
        "0 calc(0px - var(--stack-peek-offset) - (var(--shrink) * var(--height)))",
    },
  },
  popupTop: {
    "--closed-translate": "0 calc(-100% - var(--inset))",
    borderBlockEndColor: tokens["--border"],
    borderBlockEndStyle: "solid",
    borderBlockEndWidth: 1,
    transformOrigin: "50% var(--inset)",
    "::after": {
      blockSize: "var(--bleed)",
      insetBlockEnd: "100%",
      insetInline: 0,
    },
    "@starting-style": {
      translate: "var(--closed-translate)",
    },
    "[data-nested-drawer-open]": {
      scale: "var(--scale)",
      translate:
        "0 calc(var(--stack-peek-offset) + (var(--shrink) * var(--height)))",
    },
  },
  popupLeft: {
    "--closed-translate": "calc(-100% - var(--inset)) 0",
    borderInlineEndColor: tokens["--border"],
    borderInlineEndStyle: "solid",
    borderInlineEndWidth: 1,
    inlineSize: "calc(100% - 3rem)",
    maxInlineSize: "28rem",
    transformOrigin: "right",
    "::after": {
      inlineSize: "var(--bleed)",
      insetBlock: 0,
      insetInlineEnd: "100%",
    },
    "@starting-style": {
      translate: "var(--closed-translate)",
    },
    "[data-nested-drawer-open]": {
      scale: "var(--scale)",
      translate: "var(--stack-peek-offset) 0",
    },
  },
  popupRight: {
    "--closed-translate": "calc(100% + var(--inset)) 0",
    borderInlineStartColor: tokens["--border"],
    borderInlineStartStyle: "solid",
    borderInlineStartWidth: 1,
    gridColumnStart: 2,
    inlineSize: "calc(100% - 3rem)",
    maxInlineSize: "28rem",
    transformOrigin: "left",
    "::after": {
      inlineSize: "var(--bleed)",
      insetBlock: 0,
      insetInlineStart: "100%",
    },
    "@starting-style": {
      translate: "var(--closed-translate)",
    },
    "[data-nested-drawer-open]": {
      scale: "var(--scale)",
      translate: "calc(0px - var(--stack-peek-offset)) 0",
    },
  },
  verticalPopup: {
    blockSize: "var(--drawer-height, auto)",
    "--height":
      "max(0px, var(--drawer-frontmost-height, var(--drawer-height, 0px)))",
    "[data-nested-drawer-open]": { blockSize: "var(--height)" },
  },
  roundedBottom: {
    borderStartEndRadius: "var(--radius)",
    borderStartStartRadius: "var(--radius)",
    "::before": {
      borderStartEndRadius: "calc(var(--radius) - 1px)",
      borderStartStartRadius: "calc(var(--radius) - 1px)",
    },
  },
  roundedTop: {
    borderEndEndRadius: "var(--radius)",
    borderEndStartRadius: "var(--radius)",
    "::before": {
      borderEndEndRadius: "calc(var(--radius) - 1px)",
      borderEndStartRadius: "calc(var(--radius) - 1px)",
    },
  },
  roundedLeft: {
    borderEndEndRadius: "var(--radius)",
    borderStartEndRadius: "var(--radius)",
    "::before": {
      borderEndEndRadius: "calc(var(--radius) - 1px)",
      borderStartEndRadius: "calc(var(--radius) - 1px)",
    },
  },
  roundedRight: {
    borderEndStartRadius: "var(--radius)",
    borderStartStartRadius: "var(--radius)",
    "::before": {
      borderEndStartRadius: "calc(var(--radius) - 1px)",
      borderStartStartRadius: "calc(var(--radius) - 1px)",
    },
  },
  insetPopup: {
    "::before": { display: "none" },
    "@media (min-width: 640px)": {
      borderColor: tokens["--border"],
      borderRadius: "var(--radius)",
      borderStyle: "solid",
      borderWidth: 1,
      "::before": {
        borderRadius: "calc(var(--radius) - 1px)",
        display: "block",
      },
      "::after": { backgroundColor: "transparent" },
    },
  },
  straightPopup: { "--stack-step": "0" },
  close: {
    insetBlockStart: "0.125rem",
    insetInlineEnd: "0.125rem",
    position: "absolute",
    zIndex: 1,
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
  surface: {
    backgroundColor: "inherit",
    borderRadius: "var(--radius-sm)",
    display: "flex",
    flexDirection: "column",
    minBlockSize: 0,
    overflowX: "hidden",
    overflowY: "auto",
  },
  header: {
    paddingBlockEnd: {
      default: null,
      ':is(:is([data-slot="dialog-surface"], [data-slot="sheet-surface"], [data-slot="drawer-surface"]):has([data-slot$="panel"]) > [data-slot="drawer-header"])':
        "0.75rem",
      "@media (max-width: 639px)": "1rem",
    },
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    padding: "1.5rem",
  },
  footer: {
    backgroundColor: "inherit",
    display: "flex",
    flexDirection: {
      default: "column-reverse",
      "@media (min-width: 640px)": "row",
    },
    gap: "0.5rem",
    paddingBlockEnd: "var(--safe-area-inset-bottom, 0px)",
    paddingInline: "1.5rem",
    borderEndEndRadius: {
      default: null,
      "@media (min-width: 640px)": {
        default: null,
        ':is([data-slot="drawer-popup"][data-variant="inset"] [data-slot="drawer-footer"])':
          "calc(var(--radius) - 1px)",
      },
    },
    borderEndStartRadius: {
      default: null,
      "@media (min-width: 640px)": {
        default: null,
        ':is([data-slot="drawer-popup"][data-variant="inset"] [data-slot="drawer-footer"])':
          "calc(var(--radius) - 1px)",
      },
    },
    justifyContent: {
      default: null,
      "@media (min-width: 640px)": "flex-end",
    },
  },
  footerDefault: {
    paddingBlockEnd: "calc(env(safe-area-inset-bottom, 0px) + 1rem)",
    paddingBlockStart: "1rem",
  },
  footerBare: {
    paddingBlockStart: {
      default: "1rem",
      ':is(:is([data-slot="dialog-surface"], [data-slot="sheet-surface"], [data-slot="drawer-surface"]):has([data-slot$="panel"]) > [data-slot="drawer-footer"])':
        "0.75rem",
    },
    paddingBlockEnd: "calc(env(safe-area-inset-bottom, 0px) + 1.5rem)",
  },
  noSelection: { cursor: "default" },
  title: {
    fontFamily: tokens["--font-heading"],
    fontSize: "1.25rem",
    fontWeight: 400,
    lineHeight: 1.25,
  },
  description: { color: tokens["--muted-foreground"], fontSize: "0.875rem" },
  panel: {
    paddingBlockStart: {
      default: null,
      ':is(:is([data-slot="dialog-popup"], [data-slot="sheet-popup"], [data-slot="drawer-popup"]):has([data-slot$="header"]) [data-slot="drawer-panel"])':
        "0.25rem",
    },
    paddingBlockEnd: {
      default: null,
      ':is(:is([data-slot="dialog-popup"], [data-slot="sheet-popup"], [data-slot="drawer-popup"]):has([data-slot$="footer"][data-variant="bare"]) [data-slot="drawer-panel"])':
        "0.25rem",
    },
    padding: "1.5rem",
  },
  touchAuto: { touchAction: "auto" },
  bar: {
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
    padding: "0.75rem",
    position: "absolute",
    touchAction: "none",
    "::before": {
      backgroundColor: tokens["--input"],
      borderRadius: "9999px",
      content: '""',
    },
  },
  barHorizontal: {
    insetBlock: 0,
    "::before": { blockSize: "3rem", inlineSize: "0.25rem" },
  },
  barVertical: {
    insetInline: 0,
    "::before": { blockSize: "0.25rem", inlineSize: "3rem" },
  },
  barTop: { bottom: 0 },
  barBottom: { top: 0 },
  barLeft: { right: 0 },
  barRight: { left: 0 },
  menu: { display: "flex", flexDirection: "column", margin: "-0.5rem" },
  menuItem: {
    alignItems: "center",
    borderRadius: tokens["--radius"],
    color: tokens["--foreground"],
    cursor: "default",
    display: "flex",
    fontSize: { default: "1rem", "@media (min-width: 640px)": "0.875rem" },
    gap: "0.5rem",
    inlineSize: "100%",
    minBlockSize: { default: "2.25rem", "@media (min-width: 640px)": "2rem" },
    outline: "none",
    paddingBlock: "0.25rem",
    paddingInline: "0.5rem",
    userSelect: "none",
    ":hover": {
      backgroundColor: tokens["--accent"],
      color: tokens["--accent-foreground"],
    },
    ":disabled": { opacity: 0.64, pointerEvents: "none" },
    "[data-variant=destructive]": { color: tokens["--destructive-foreground"] },
  },
  menuSeparator: {
    backgroundColor: tokens["--border"],
    blockSize: 1,
    marginBlock: "0.25rem",
    marginInline: "0.5rem",
  },
  menuGroup: { display: "flex", flexDirection: "column" },
  menuGroupLabel: {
    color: tokens["--muted-foreground"],
    fontSize: "0.75rem",
    fontWeight: 500,
    paddingBlock: "0.375rem",
    paddingInline: "0.5rem",
  },
  menuTriggerIcon: {
    marginInlineEnd: "-0.125rem",
    marginInlineStart: "auto",
    opacity: 0.8,
  },
  choiceItem: {
    alignItems: "center",
    borderRadius: tokens["--radius"],
    color: tokens["--foreground"],
    cursor: "default",
    display: "grid",
    fontSize: { default: "1rem", "@media (min-width: 640px)": "0.875rem" },
    gap: "0.5rem",
    inlineSize: "100%",
    minBlockSize: { default: "2.25rem", "@media (min-width: 640px)": "2rem" },
    outline: "none",
    paddingBlock: "0.25rem",
    paddingInlineStart: "0.5rem",
    userSelect: "none",
    ":hover": {
      backgroundColor: tokens["--accent"],
      color: tokens["--accent-foreground"],
    },
    "[data-disabled]": { opacity: 0.64, pointerEvents: "none" },
  },
  choiceDefault: { gridTemplateColumns: "1rem 1fr", paddingInlineEnd: "1rem" },
  choiceSwitch: {
    columnGap: "1rem",
    gridTemplateColumns: "1fr auto",
    paddingInlineEnd: "0.375rem",
  },
  choiceFirst: { gridColumnStart: 1 },
  choiceSecond: { gridColumnStart: 2 },
  switch: {
    alignItems: "center",
    backgroundColor: tokens["--input"],
    blockSize: "calc(var(--thumb-size) + 2px)",
    borderRadius: "9999px",
    display: "inline-flex",
    flexShrink: 0,
    gridColumnStart: 2,
    inlineSize: "calc(var(--thumb-size) * 2 - 2px)",
    padding: 1,
    "--thumb-size": { default: "1rem", "@media (min-width: 640px)": "0.75rem" },
    "[data-state=checked]": { backgroundColor: tokens["--accent-solid"] },
  },
  switchThumb: {
    scale: {
      default: null,
      ':is([data-slot="drawer-menu-checkbox-item"]:active [data-slot="drawer-menu-switch-thumb"])':
        "1.1 1",
    },
    transformOrigin: {
      default: "left",
      ':is([data-slot="drawer-menu-checkbox-item"][data-state=checked] [data-slot="drawer-menu-switch-thumb"])':
        "var(--thumb-size) 50%",
    },
    translate: {
      default: null,
      ':is([data-slot="drawer-menu-checkbox-item"][data-state=checked] [data-slot="drawer-menu-switch-thumb"])':
        "calc(var(--thumb-size) - 4px) 0",
    },
    aspectRatio: "1",
    backgroundColor: tokens["--background"],
    blockSize: "100%",
    borderRadius: "var(--thumb-size)",
    display: "block",
    pointerEvents: "none",
    transition:
      "translate .15s, border-radius .15s, scale .1s .1s, transform-origin .15s",
  },
})

const swipeStyles = {
  bottom: styles.swipeBottom,
  left: styles.swipeLeft,
  right: styles.swipeRight,
  top: styles.swipeTop,
} as const

const viewportStyles = {
  bottom: styles.viewportBottom,
  left: styles.viewportLeft,
  right: styles.viewportRight,
  top: styles.viewportTop,
} as const

const popupStyles = {
  bottom: styles.popupBottom,
  left: styles.popupLeft,
  right: styles.popupRight,
  top: styles.popupTop,
} as const

const roundedStyles = {
  bottom: styles.roundedBottom,
  left: styles.roundedLeft,
  right: styles.roundedRight,
  top: styles.roundedTop,
} as const

const barPositionStyles = {
  bottom: styles.barBottom,
  left: styles.barLeft,
  right: styles.barRight,
  top: styles.barTop,
} as const

export function Drawer({
  swipeDirection,
  position = "bottom",
  ...props
}: DrawerPrimitive.RootProps & { position?: DrawerPosition }) {
  return (
    <DrawerContext.Provider value={position}>
      <DrawerPrimitive.Root
        swipeDirection={swipeDirection ?? directionMap[position]}
        {...props}
      />
    </DrawerContext.Provider>
  )
}

export const DrawerPortal: typeof Portal = Portal

export function DrawerTrigger({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DrawerPrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DrawerPrimitive.Trigger
      data-slot="drawer-trigger"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function DrawerClose({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DrawerPrimitive.CloseTrigger>>) {
  const id = useId()
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DrawerPrimitive.CloseTrigger
      id={id}
      data-slot="drawer-close"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function DrawerSwipeArea({
  xstyle: consumerXstyle,
  className,
  position: positionProp,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof DrawerPrimitive.SwipeArea>,
  {
    position?: DrawerPosition
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const contextPosition = useContext(DrawerContext)
  const position = positionProp ?? contextPosition

  return (
    <DrawerPrimitive.SwipeArea
      data-slot="drawer-swipe-area"
      {...mergeStylexProps(
        stylexProps(className, styles.swipeArea, swipeStyles[position], xstyle),
        props,
      )}
    />
  )
}

export function DrawerBackdrop({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DrawerPrimitive.Backdrop>>) {
  const props = restProps
  const xstyle = consumerXstyle
  const drawer = useDrawerContext()

  if (!drawer.getContentProps()["aria-modal"]) return null

  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-backdrop"
      {...mergeStylexProps(
        stylexProps(className, styles.backdrop, xstyle),
        props,
      )}
    />
  )
}

export function DrawerViewport({
  xstyle: consumerXstyle,
  className,
  position = "bottom",
  variant = "default",
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof DrawerPrimitive.Positioner>,
  {
    position?: DrawerPosition
    variant?: DrawerVariant
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DrawerPrimitive.Positioner
      data-slot="drawer-viewport"
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.viewport,
          viewportStyles[position],
          variant === "inset" && styles.viewportInset,
          variant === "inset" &&
            position !== "bottom" &&
            styles.viewportInsetNotBottom,
          variant === "inset" &&
            position !== "top" &&
            styles.viewportInsetNotTop,
          xstyle,
        ),
        props,
      )}
    />
  )
}

export function DrawerPopup({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  showCloseButton = false,
  position: positionProp,
  variant = "default",
  showBar = false,
  frameTitle,
  portalProps,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof DrawerPrimitive.Content>,
  {
    showCloseButton?: boolean
    position?: DrawerPosition
    variant?: DrawerVariant
    showBar?: boolean
    frameTitle?: ReactNode
    portalProps?: PortalProps
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const contextPosition = useContext(DrawerContext)
  const position = positionProp ?? contextPosition

  return (
    <DrawerPortal {...portalProps}>
      <DrawerBackdrop />
      <DrawerViewport position={position} variant={variant}>
        <DrawerPrimitive.Content
          asChild={asChild}
          data-position={position}
          data-slot="drawer-popup"
          data-variant={variant}
          {...mergeStylexProps(
            stylexProps(
              className,
              styles.popup,
              popupStyles[position],
              (position === "bottom" || position === "top") &&
                styles.verticalPopup,
              variant !== "straight" && roundedStyles[position],
              variant === "inset" && styles.insetPopup,
              variant === "straight" && styles.straightPopup,
              xstyle,
            ),
            props,
          )}
        >
          {asChild ? (
            children
          ) : (
            <>
              {frameTitle != null || showCloseButton ? (
                <div {...stylex.props(styles.frameTitle)}>{frameTitle}</div>
              ) : null}
              <div data-slot="drawer-surface" {...stylex.props(styles.surface)}>
                {children}
              </div>
              {showCloseButton ? (
                <DrawerPrimitive.CloseTrigger asChild>
                  <Button
                    aria-label="Close"
                    size="icon"
                    variant="ghost"
                    xstyle={styles.close}
                  >
                    <XIcon {...stylex.props(styles.closeIcon)} />
                  </Button>
                </DrawerPrimitive.CloseTrigger>
              ) : null}
              {showBar ? <DrawerBar /> : null}
            </>
          )}
        </DrawerPrimitive.Content>
      </DrawerViewport>
    </DrawerPortal>
  )
}

export function DrawerHeader({
  xstyle: consumerXstyle,
  className,
  allowSelection = false,
  asChild,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.div>,
  {
    allowSelection?: boolean
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(
      className,
      styles.header,
      !allowSelection && styles.noSelection,
      xstyle,
    ),
    "data-slot": "drawer-header",
  }

  return (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DrawerFooter({
  xstyle: consumerXstyle,
  className,
  variant = "default",
  allowSelection = true,
  asChild,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.div>,
  {
    variant?: "default" | "bare"
    allowSelection?: boolean
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(
      className,
      styles.footer,
      !allowSelection && styles.noSelection,
      variant === "default" ? styles.footerDefault : styles.footerBare,
      xstyle,
    ),
    "data-slot": "drawer-footer",
    "data-variant": variant,
  }

  return (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DrawerTitle({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DrawerPrimitive.Title>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      {...mergeStylexProps(stylexProps(className, styles.title, xstyle), props)}
    />
  )
}

export function DrawerDescription({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DrawerPrimitive.Description>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      {...mergeStylexProps(
        stylexProps(className, styles.description, xstyle),
        props,
      )}
    />
  )
}

export function DrawerPanel({
  xstyle: consumerXstyle,
  className,
  scrollFade = true,
  scrollable = true,
  allowSelection = true,
  asChild,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.div>,
  {
    scrollFade?: boolean
    scrollable?: boolean
    allowSelection?: boolean
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(
      className,
      styles.panel,
      !allowSelection && styles.noSelection,
      xstyle,
    ),
    "data-slot": "drawer-panel",
  }

  const content = (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )

  return scrollable ? (
    <ScrollArea
      className={stylex.props(styles.touchAuto).className}
      overscrollContain
      scrollFade={scrollFade}
    >
      {content}
    </ScrollArea>
  ) : (
    content
  )
}

export function DrawerBar({
  xstyle: consumerXstyle,
  className,
  position: positionProp,
  asChild,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.div>,
  {
    position?: DrawerPosition
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const contextPosition = useContext(DrawerContext)
  const position = positionProp ?? contextPosition
  const horizontal = position === "left" || position === "right"

  const defaultProps = {
    "aria-hidden": true as const,
    ...stylexProps(
      className,
      styles.bar,
      horizontal ? styles.barHorizontal : styles.barVertical,
      barPositionStyles[position],
      xstyle,
    ),
    "data-slot": "drawer-bar",
  }

  return (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DrawerContent({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DrawerPrimitive.Content>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DrawerPrimitive.Content
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function DrawerMenu({
  xstyle: consumerXstyle,
  className,
  asChild,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.nav>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.menu, xstyle),
    "data-slot": "drawer-menu",
  }

  return (
    <ark.nav asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DrawerMenuItem({
  xstyle: consumerXstyle,
  className,
  variant = "default",
  asChild,
  disabled,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ark.button>,
  {
    variant?: "default" | "destructive"
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.menuItem, xstyle),
    "data-slot": "drawer-menu-item",
    "data-variant": variant,
    disabled,
    type: "button" as const,
  }

  return (
    <ark.button asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DrawerMenuSeparator({
  xstyle: consumerXstyle,
  className,
  asChild,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.div>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.menuSeparator, xstyle),
    "data-slot": "drawer-menu-separator",
  }

  return (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DrawerMenuGroup({
  xstyle: consumerXstyle,
  className,
  asChild,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.div>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.menuGroup, xstyle),
    "data-slot": "drawer-menu-group",
  }

  return (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DrawerMenuGroupLabel({
  xstyle: consumerXstyle,
  className,
  asChild,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.div>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.menuGroupLabel, xstyle),
    "data-slot": "drawer-menu-group-label",
  }

  return (
    <ark.div asChild={asChild} {...mergeStylexProps(defaultProps, props)} />
  )
}

export function DrawerMenuTrigger({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof DrawerPrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <DrawerTrigger
      asChild={asChild}
      data-slot="drawer-menu-trigger"
      {...mergeStylexProps(
        stylexProps(className, styles.menuItem, xstyle),
        props,
      )}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <ChevronRightIcon
            {...stylex.props(drawerSlotStyles.icon, styles.menuTriggerIcon)}
          />
        </>
      )}
    </DrawerTrigger>
  )
}

export function DrawerMenuCheckboxItem({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  checked,
  defaultChecked,
  onCheckedChange,
  variant = "default",
  disabled,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof CheckboxPrimitive.Root>,
  {
    variant?: "default" | "switch"
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <CheckboxPrimitive.Root
      asChild={asChild}
      checked={checked}

      data-slot="drawer-menu-checkbox-item"
      data-variant={variant}
      defaultChecked={defaultChecked}
      disabled={disabled}
      onCheckedChange={onCheckedChange}
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.choiceItem,
          variant === "switch" ? styles.choiceSwitch : styles.choiceDefault,
          xstyle,
        ),
        props,
      )}
    >
      {asChild ? (
        children
      ) : (
        <>
          <CheckboxPrimitive.HiddenInput />
          {variant === "switch" ? (
            <>
              <span {...stylex.props(styles.choiceFirst)}>{children}</span>
              <CheckboxPrimitive.Control {...stylex.props(styles.switch)}>
                <span
                  {...stylex.props(styles.switchThumb)}
                  data-slot="drawer-menu-switch-thumb"
                />
              </CheckboxPrimitive.Control>
            </>
          ) : (
            <>
              <CheckboxPrimitive.Indicator
                {...stylex.props(styles.choiceFirst)}
              >
                <svg
                  {...stylex.props(drawerSlotStyles.icon)}
                  fill="none"
                  height="24"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
                </svg>
              </CheckboxPrimitive.Indicator>
              <span {...stylex.props(styles.choiceSecond)}>{children}</span>
            </>
          )}
        </>
      )}
    </CheckboxPrimitive.Root>
  )
}

export function DrawerMenuRadioGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof RadioGroupPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <RadioGroupPrimitive.Root
      data-slot="drawer-menu-radio-group"
      {...mergeStylexProps(
        stylexProps(className, styles.menuGroup, xstyle),
        props,
      )}
    />
  )
}

export function DrawerMenuRadioItem({
  xstyle: consumerXstyle,
  className,
  children,
  asChild,
  value,
  disabled,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof RadioGroupPrimitive.Item>,
  {
    value: string
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <RadioGroupPrimitive.Item
      asChild={asChild}
      data-slot="drawer-menu-radio-item"
      disabled={disabled}
      value={value}
      {...mergeStylexProps(
        stylexProps(className, styles.choiceItem, styles.choiceDefault, xstyle),
        props,
      )}
    >
      {asChild ? (
        children
      ) : (
        <>
          <RadioGroupPrimitive.ItemHiddenInput />
          <RadioGroupPrimitive.ItemControl
            {...stylex.props(styles.choiceFirst)}
          >
            <svg
              {...stylex.props(drawerSlotStyles.icon)}
              fill="none"
              height="24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
            </svg>
          </RadioGroupPrimitive.ItemControl>
          <span {...stylex.props(styles.choiceSecond)}>{children}</span>
        </>
      )}
    </RadioGroupPrimitive.Item>
  )
}

export { DrawerPrimitive }
