"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Slider as SliderPrimitive } from "@ark-ui/react/slider"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { themeMarker, tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    inlineSize: {
      default: null,
      "[data-orientation=horizontal]": "100%",
    },
  },
  control: {
    alignItems: "center",
    blockSize: {
      default: null,
      "[data-orientation=vertical]": "100%",
    },
    display: "flex",
    flexDirection: {
      default: "row",
      "[data-orientation=vertical]": "column",
    },
    inlineSize: {
      default: null,
      "[data-orientation=horizontal]": "100%",
    },
    minBlockSize: {
      default: null,
      "[data-orientation=vertical]": "11rem",
    },
    minInlineSize: {
      default: null,
      "[data-orientation=horizontal]": "11rem",
    },
    opacity: {
      default: 1,
      "[data-disabled]": 0.64,
    },
    pointerEvents: {
      default: "auto",
      "[data-disabled]": "none",
    },
    touchAction: "none",
    userSelect: "none",
  },
  track: {
    blockSize: {
      default: "0.25rem",
      "[data-orientation=vertical]": "100%",
    },
    flexGrow: 1,
    inlineSize: {
      default: "100%",
      "[data-orientation=vertical]": "0.25rem",
    },
    position: "relative",
    userSelect: "none",
    "::before": {
      backgroundColor: tokens["--input"],
      borderRadius: "9999px",
      content: '""',
      position: "absolute",
      insetBlock: {
        default: null,
        '[data-orientation="horizontal"]': 0,
        '[data-orientation="vertical"]': "0.125rem",
      },
      insetInline: {
        default: null,
        '[data-orientation="horizontal"]': "0.125rem",
        '[data-orientation="vertical"]': 0,
      },
    },
  },
  indicator: {
    backgroundColor: tokens["--accent-solid"],
    blockSize: { "[data-orientation=horizontal]": "100%" },
    borderRadius: "9999px",
    inlineSize: { "[data-orientation=vertical]": "100%" },
    userSelect: "none",
  },
  thumb: {
    backgroundClip: "padding-box",
    backgroundColor: tokens["--accent-solid-foreground"],
    blockSize: {
      default: "1.25rem",
      "@media (min-width: 640px)": "1rem",
    },
    borderColor: {
      default: tokens["--input"],
      [stylex.when.ancestor('[data-theme="dark"]', themeMarker)]:
        tokens["--background"],
    },
    borderRadius: "9999px",
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: tokens["--shadow-sm"],
    display: "block",
    flexShrink: 0,
    inlineSize: {
      default: "1.25rem",
      "@media (min-width: 640px)": "1rem",
    },
    outline: "none",
    scale: {
      default: 1,
      "[data-dragging]": 1.2,
    },
    transitionProperty: "box-shadow, scale",
    userSelect: "none",
    ":focus-visible": {
      boxShadow: `0 0 0 3px color-mix(in oklab, var(--ring, currentColor) 24%, transparent)`,
    },
  },
  value: {
    display: "flex",
    fontSize: "0.875rem",
    justifyContent: "end",
  },
})

export function Slider({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof SliderPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const values = value ?? defaultValue
  const thumbCount = values?.length ?? 1

  return (
    <SliderPrimitive.Root
      asChild={asChild}
      defaultValue={defaultValue ?? [min]}
      max={max}
      min={min}
      thumbAlignment="contain"
      value={value}
      {...mergeStylexProps(stylexProps(className, styles.root, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <>
          {children}
          <SliderPrimitive.Control
            {...stylex.props(styles.control)}
            data-slot="slider-control"
          >
            <SliderPrimitive.Track
              {...stylex.props(styles.track)}
              data-slot="slider-track"
            >
              <SliderPrimitive.Range
                {...stylex.props(styles.indicator)}
                data-slot="slider-indicator"
              />
            </SliderPrimitive.Track>
            {Array.from({ length: thumbCount }, (_, index) => (
              <SliderPrimitive.Thumb
                key={String(index)}
                {...stylex.props(styles.thumb)}
                data-slot="slider-thumb"
                index={index}
              >
                <SliderPrimitive.HiddenInput />
              </SliderPrimitive.Thumb>
            ))}
          </SliderPrimitive.Control>
        </>
      )}
    </SliderPrimitive.Root>
  )
}

export function SliderValue({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof SliderPrimitive.ValueText>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <SliderPrimitive.ValueText
      data-slot="slider-value"
      {...mergeStylexProps(stylexProps(className, styles.value, xstyle), props)}
    />
  )
}

export { SliderPrimitive }
