"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ScrollArea as ScrollAreaPrimitive } from "@ark-ui/react/scroll-area"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    blockSize: "100%",
    inlineSize: "100%",
    minBlockSize: 0,
  },
  viewport: {
    blockSize: "100%",
    maxBlockSize: "inherit",
    borderRadius: "inherit",
    outline: "none",
    scrollbarWidth: "none",
    transitionProperty: "box-shadow",
    ":focus-visible": {
      boxShadow: `0 0 0 2px ${tokens["--ring"]}, 0 0 0 3px ${tokens["--background"]}`,
    },
  },
  overscrollContain: {
    "[data-overflow-x]": { overscrollBehaviorInline: "contain" },
    "[data-overflow-y]": { overscrollBehaviorBlock: "contain" },
  },
  scrollFade: {
    maskComposite: "intersect",
    maskImage:
      "linear-gradient(to bottom, transparent 0, #000 min(var(--fade-size),var(--scroll-fade-top, var(--fade-size))), #000 calc(100% - min(var(--fade-size),var(--scroll-fade-bottom, var(--fade-size)))), transparent 100%), linear-gradient(to right, transparent 0, #000 min(var(--fade-size),var(--scroll-fade-left, var(--fade-size))), #000 calc(100% - min(var(--fade-size),var(--scroll-fade-right, var(--fade-size)))), transparent 100%)",
    "--fade-size": "1.5rem",
    "[data-at-top]": { "--scroll-fade-top": "0px" },
    "[data-at-bottom]": { "--scroll-fade-bottom": "0px" },
    "[data-at-left]": { "--scroll-fade-left": "0px" },
    "[data-at-right]": { "--scroll-fade-right": "0px" },
  },
  scrollbarGutter: {
    "[data-overflow-x]": { paddingBlockEnd: "0.625rem" },
    "[data-overflow-y]": { paddingInlineEnd: "0.625rem" },
  },
  fill: { blockSize: "100%", inlineSize: "100%" },
  intrinsicContentMinWidth: { minInlineSize: "auto" },
  scrollbar: {
    display: "flex",
    margin: "0.25rem",
    opacity: 0,
    transitionDelay: "300ms",
    transitionProperty: "opacity",
    '[data-orientation="horizontal"]:not([data-overflow-x])': {
      visibility: "hidden",
    },
    '[data-orientation="vertical"]:not([data-overflow-y])': {
      visibility: "hidden",
    },
    "[data-dragging]": { opacity: 1, transitionDelay: "0ms" },
    "[data-hover]": {
      opacity: 1,
      transitionDelay: "0ms",
      transitionDuration: "100ms",
    },
    "[data-scrolling]": {
      opacity: 1,
      transitionDelay: "0ms",
      transitionDuration: "100ms",
    },
    "[data-orientation=horizontal]": {
      blockSize: "0.375rem",
      flexDirection: "column",
    },
    "[data-orientation=vertical]": { inlineSize: "0.375rem" },
  },
  thumb: {
    backgroundColor: tokens["--input"],
    borderRadius: "9999px",
    flexGrow: 1,
    flexShrink: 0,
    position: "relative",
  },
})

export function ScrollArea({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  scrollFade = false,
  scrollbarGutter = false,
  fill = false,
  clampContentMinWidth = true,
  overscrollContain = false,
  "aria-label": ariaLabel,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ScrollAreaPrimitive.Root>,
  {
    scrollFade?: boolean
    scrollbarGutter?: boolean
    fill?: boolean
    clampContentMinWidth?: boolean
    overscrollContain?: boolean
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const label = ariaLabel ?? "Scrollable content"

  return (
    <ScrollAreaPrimitive.Root
      asChild={asChild}
      aria-label={asChild ? ariaLabel : undefined}
      {...mergeStylexProps(stylexProps(className, styles.root, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          <ScrollAreaPrimitive.Viewport
            {...stylex.props(
              styles.viewport,
              overscrollContain && styles.overscrollContain,
              scrollFade && styles.scrollFade,
              scrollbarGutter && styles.scrollbarGutter,
            )}
            aria-label={label}
            data-slot="scroll-area-viewport"
            // Keep the scroll viewport named without adding a landmark.
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
            role="group"
            tabIndex={0}
          >
            <ScrollAreaPrimitive.Content
              {...stylex.props(
                fill && styles.fill,
                !clampContentMinWidth && styles.intrinsicContentMinWidth,
              )}
              data-slot="scroll-area-content"
            >
              {children}
            </ScrollAreaPrimitive.Content>
          </ScrollAreaPrimitive.Viewport>
          <ScrollBar orientation="vertical" />
          <ScrollBar orientation="horizontal" />
          <ScrollAreaPrimitive.Corner data-slot="scroll-area-corner" />
        </>
      )}
    </ScrollAreaPrimitive.Root>
  )
}

export function ScrollBar({
  xstyle: consumerXstyle,
  className,
  orientation = "vertical",
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ScrollAreaPrimitive.Scrollbar>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      {...mergeStylexProps(
        stylexProps(className, styles.scrollbar, xstyle),
        props,
      )}
    >
      {children ?? (
        <ScrollAreaPrimitive.Thumb
          {...stylex.props(styles.thumb)}
          data-slot="scroll-area-thumb"
        />
      )}
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollAreaPrimitive }
