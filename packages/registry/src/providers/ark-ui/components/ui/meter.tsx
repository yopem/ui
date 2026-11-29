"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Progress as MeterPrimitive } from "@ark-ui/react/progress"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  native: {
    blockSize: 1,
    clipPath: "inset(50%)",
    inlineSize: 1,
    overflow: "hidden",
    position: "absolute",
  },
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    inlineSize: "100%",
  },
  label: {
    color: tokens["--foreground"],
    fontSize: "0.875rem",
    fontWeight: 500,
  },
  track: {
    backgroundColor: tokens["--input"],
    blockSize: "0.5rem",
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
  value: {
    color: tokens["--foreground"],
    fontSize: "0.875rem",
    fontVariantNumeric: "tabular-nums",
  },
})

export function Meter({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof MeterPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <MeterPrimitive.Root
      asChild={asChild}
      aria-label={asChild ? label : undefined}
      aria-labelledby={asChild ? labelledBy : undefined}
      data-slot="meter"
      {...mergeStylexProps(stylexProps(className, styles.root, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          <MeterPrimitive.Context>
            {(state) => (
              <meter
                {...stylex.props(styles.native)}
                aria-label={label}
                aria-labelledby={
                  labelledBy ?? (label ? undefined : state.getLabelProps().id)
                }
                min={state.min}
                max={state.max}
                value={state.value ?? state.min}
              />
            )}
          </MeterPrimitive.Context>
          {children ?? (
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
          )}
        </>
      )}
    </MeterPrimitive.Root>
  )
}

export function MeterLabel({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof MeterPrimitive.Label>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <MeterPrimitive.Label
      data-slot="meter-label"
      {...mergeStylexProps(stylexProps(className, styles.label, xstyle), props)}
    />
  )
}

export function MeterTrack({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof MeterPrimitive.Track>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <MeterPrimitive.Track
      aria-hidden="true"
      data-slot="meter-track"
      {...mergeStylexProps(stylexProps(className, styles.track, xstyle), props)}
    />
  )
}

export function MeterIndicator({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof MeterPrimitive.Range>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <MeterPrimitive.Range
      data-slot="meter-indicator"
      {...mergeStylexProps(
        stylexProps(className, styles.indicator, xstyle),
        props,
      )}
    />
  )
}

export function MeterValue({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof MeterPrimitive.ValueText>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <MeterPrimitive.ValueText
      data-slot="meter-value"
      {...mergeStylexProps(stylexProps(className, styles.value, xstyle), props)}
    />
  )
}

export { MeterPrimitive }
