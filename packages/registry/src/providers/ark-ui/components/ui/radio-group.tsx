"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { RadioGroup as RadioGroupPrimitive } from "@ark-ui/react/radio-group"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  group: { display: "flex", flexDirection: "column", gap: "0.75rem" },
  label: {
    alignItems: "center",
    color: tokens["--foreground"],
    display: "inline-flex",
    fontSize: { default: "0.875rem", "@media (min-width: 640px)": "0.75rem" },
    fontWeight: 500,
    gap: "0.5rem",
    lineHeight: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
  },
  radio: {
    alignItems: "center",
    backgroundColor: tokens["--control-background"],
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    borderColor: {
      default: tokens["--input"],
      "[data-invalid]":
        "color-mix(in oklab, var(--destructive, currentColor) 36%, transparent)",
    },
    borderRadius: "9999px",
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: tokens["--shadow-sm"],
    cursor: { default: "default", "[data-disabled]": "not-allowed" },
    display: "inline-flex",
    flexShrink: 0,
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    justifyContent: "center",
    opacity: { default: 1, "[data-disabled]": 0.64 },
    outline: "none",
    position: "relative",
    transitionProperty: "box-shadow",
    "[data-focus-visible]": {
      boxShadow: `0 0 0 2px ${tokens["--ring"]}, 0 0 0 3px ${tokens["--background"]}`,
    },
  },
  indicator: {
    alignItems: "center",
    backgroundColor: tokens["--accent-solid"],
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    borderRadius: "9999px",
    display: {
      default: "flex",
      ':is([data-part="item-control"][data-state="unchecked"] > [data-slot="radio-indicator"])':
        "none",
    },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inset: -1,
    justifyContent: "center",
    position: "absolute",
    "::before": {
      backgroundColor: tokens["--accent-solid-foreground"],
      blockSize: { default: "0.5rem", "@media (min-width: 640px)": "0.375rem" },
      borderRadius: "9999px",
      content: '""',
      inlineSize: {
        default: "0.5rem",
        "@media (min-width: 640px)": "0.375rem",
      },
    },
  },
})

export function RadioGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof RadioGroupPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      {...mergeStylexProps(stylexProps(className, styles.group, xstyle), props)}
    />
  )
}

export function Radio({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof RadioGroupPrimitive.Item>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <RadioGroupPrimitive.Item
      asChild={asChild}
      aria-label={asChild ? ariaLabel : undefined}
      aria-labelledby={asChild ? ariaLabelledBy : undefined}
      data-slot="radio"
      {...(asChild
        ? stylexProps(className, xstyle)
        : stylex.props(styles.label))}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <RadioGroupPrimitive.ItemHiddenInput
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
          />
          <RadioGroupPrimitive.ItemControl
            asChild
            {...stylexProps(className, styles.radio, xstyle)}
          >
            <ark.span>
              <ark.span
                {...stylex.props(styles.indicator)}
                data-slot="radio-indicator"
              />
            </ark.span>
          </RadioGroupPrimitive.ItemControl>
          {children}
        </>
      )}
    </RadioGroupPrimitive.Item>
  )
}

export {
  RadioGroupPrimitive,
  RadioGroupPrimitive as RadioPrimitive,
  Radio as RadioGroupItem,
}
