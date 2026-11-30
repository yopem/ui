"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Progress as ProgressPrimitive } from "@ark-ui/react/progress"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    inlineSize: "100%",
  },
  label: { fontSize: "0.875rem", fontWeight: 500 },
  track: {
    backgroundColor: tokens["--input"],
    blockSize: "0.375rem",
    borderRadius: "9999px",
    display: "block",
    inlineSize: "100%",
    overflow: "hidden",
  },
  indicator: {
    backgroundColor: tokens["--accent-solid"],
    blockSize: { "[data-orientation=horizontal]": "100%" },
    display: "block",
    inlineSize: { "[data-orientation=vertical]": "100%" },
    transitionDuration: "500ms",
    transitionProperty: "all",
  },
  value: { fontSize: "0.875rem", fontVariantNumeric: "tabular-nums" },
})

export function Progress({
  xstyle: consumerXstyle,
  className,
  children,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ProgressPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      {...mergeStylexProps(stylexProps(className, styles.root, xstyle), props)}
    >
      {children ?? (
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      )}
    </ProgressPrimitive.Root>
  )
}

export function ProgressLabel({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ProgressPrimitive.Label>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      {...mergeStylexProps(stylexProps(className, styles.label, xstyle), props)}
    />
  )
}

export function ProgressTrack({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ProgressPrimitive.Track>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      {...mergeStylexProps(stylexProps(className, styles.track, xstyle), props)}
    />
  )
}

export function ProgressIndicator({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ProgressPrimitive.Range>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ProgressPrimitive.Range
      data-slot="progress-indicator"
      {...mergeStylexProps(
        stylexProps(className, styles.indicator, xstyle),
        props,
      )}
    />
  )
}

export function ProgressValue({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ProgressPrimitive.ValueText>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ProgressPrimitive.ValueText
      data-slot="progress-value"
      {...mergeStylexProps(stylexProps(className, styles.value, xstyle), props)}
    />
  )
}

export { ProgressPrimitive }
