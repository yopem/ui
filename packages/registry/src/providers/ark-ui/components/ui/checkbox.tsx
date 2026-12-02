"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Checkbox as CheckboxPrimitive } from "@ark-ui/react/checkbox"
import { ark } from "@ark-ui/react/factory"
import { stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  label: {
    alignItems: "center",
    color: tokens["--foreground"],
    display: "inline-flex",
    fontSize: { default: "0.875rem", "@media (min-width: 640px)": "0.75rem" },
    fontWeight: 500,
    gap: "0.5rem",
    lineHeight: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
  },
  control: {
    alignItems: "center",
    backgroundColor: tokens["--control-background"],
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    borderColor: {
      default: tokens["--input"],
      "[data-invalid]":
        "color-mix(in oklab, var(--destructive, currentColor) 36%, transparent)",
    },
    borderRadius: "0.25rem",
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
    backgroundColor: {
      default: "transparent",
      "[data-state=checked]": tokens["--accent-solid"],
      "[data-state=indeterminate]": tokens["--accent-solid"],
    },
    borderRadius: "0.25rem",
    color: {
      default: tokens["--accent-solid-foreground"],
      "[data-state=indeterminate]": tokens["--accent-solid-foreground"],
    },
    display: { default: "flex", "[data-state=unchecked]": "none" },
    inset: -1,
    justifyContent: "center",
    position: "absolute",
  },
  icon: {
    blockSize: { default: "0.875rem", "@media (min-width: 640px)": "0.75rem" },
    inlineSize: { default: "0.875rem", "@media (min-width: 640px)": "0.75rem" },
  },
})

/** @internal */
export function CheckboxIcon({ indeterminate }: { indeterminate: boolean }) {
  return (
    <svg
      aria-hidden="true"
      {...stylex.props(styles.icon)}
      fill="none"
      height="24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d={
          indeterminate
            ? "M5.252 12h13.496"
            : "M5.252 12.7 10.2 18.63 18.748 5.37"
        }
      />
    </svg>
  )
}

export function Checkbox({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof CheckboxPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <CheckboxPrimitive.Root
      asChild={asChild}
      aria-label={asChild ? ariaLabel : undefined}
      aria-labelledby={asChild ? ariaLabelledBy : undefined}
      data-slot="checkbox"
      {...(asChild
        ? stylexProps(className, xstyle)
        : stylex.props(styles.label))}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <CheckboxPrimitive.HiddenInput
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
          />
          <CheckboxPrimitive.Control
            asChild
            {...stylexProps(className, styles.control, xstyle)}
          >
            <ark.span>
              <CheckboxPrimitive.Indicator
                asChild
                {...stylex.props(styles.indicator)}
                data-slot="checkbox-indicator"
              >
                <ark.span>
                  <CheckboxPrimitive.Context>
                    {(checkbox) => (
                      <CheckboxIcon indeterminate={checkbox.indeterminate} />
                    )}
                  </CheckboxPrimitive.Context>
                </ark.span>
              </CheckboxPrimitive.Indicator>
            </ark.span>
          </CheckboxPrimitive.Control>
          {children}
        </>
      )}
    </CheckboxPrimitive.Root>
  )
}

export { CheckboxPrimitive }
