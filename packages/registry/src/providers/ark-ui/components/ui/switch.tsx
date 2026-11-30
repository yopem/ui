"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Switch as SwitchPrimitive } from "@ark-ui/react/switch"
import { stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  layout: {
    alignItems: "center",
    display: "inline-flex",
    fontSize: { default: "0.875rem", "@media (min-width: 640px)": "0.75rem" },
    fontWeight: 500,
    gap: `calc(${tokens["--spacing"]} * 4)`,
    lineHeight: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
  },
  root: {
    alignItems: "center",
    backgroundColor: {
      default: tokens["--accent"],
      "[data-state=checked]": tokens["--accent-solid"],
    },
    blockSize: "18px",
    borderColor: "transparent",
    borderRadius: "9999px",
    borderStyle: "solid",
    borderWidth: 2,
    cursor: {
      default: "default",
      "[data-disabled]": "not-allowed",
    },
    display: "inline-flex",
    flexShrink: 0,
    inlineSize: "37px",
    opacity: {
      default: 1,
      "[data-disabled]": 0.64,
    },
    outline: "none",
    padding: 0,
    position: "relative",
    transitionDuration: "200ms",
    transitionProperty: "background-color, box-shadow",
    "[data-focus-visible]": {
      boxShadow: `0 0 0 1px ${tokens["--background"]}, 0 0 0 3px ${tokens["--ring"]}`,
    },
    "::after": {
      blockSize: { default: null, "@media (pointer: coarse)": "2.75rem" },
      content: { default: null, "@media (pointer: coarse)": '""' },
      inlineSize: { default: null, "@media (pointer: coarse)": "2.75rem" },
      insetBlockStart: { default: null, "@media (pointer: coarse)": "50%" },
      insetInlineStart: { default: null, "@media (pointer: coarse)": "50%" },
      position: { default: null, "@media (pointer: coarse)": "absolute" },
      translate: { default: null, "@media (pointer: coarse)": "-50% -50%" },
    },
  },
  thumb: {
    backgroundColor: {
      default: tokens["--muted-foreground"],
      "[data-state=checked]": tokens["--accent-solid-foreground"],
    },
    blockSize: "8px",
    inlineSize: "8px",
    borderRadius: "9999px",
    boxShadow: tokens["--shadow-sm"],
    display: "block",
    insetInlineStart: {
      default: "4px",
      "[data-state=checked]": "22px",
    },
    pointerEvents: "none",
    position: "relative",
    transition: "inset-inline-start .15s, border-radius .15s, scale .1s .1s",
    willChange: "transform",
    scale: {
      default: null,
      ':is( [data-slot="switch"]:active *, [data-slot="label"]:active *, [data-slot="field-label"]:active * ):not([data-disabled])':
        "1.1 1",
    },
  },
})

export function Switch({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof SwitchPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <SwitchPrimitive.Root
      asChild={asChild}
      aria-label={asChild ? ariaLabel : undefined}
      aria-labelledby={asChild ? ariaLabelledBy : undefined}
      data-slot="switch"
      {...(asChild
        ? stylexProps(className, xstyle)
        : stylex.props(styles.layout))}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <SwitchPrimitive.Context>
            {({ checked }) => (
              <SwitchPrimitive.HiddenInput
                aria-checked={checked}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy}
                role="switch"
              />
            )}
          </SwitchPrimitive.Context>
          <SwitchPrimitive.Control
            {...stylexProps(className, styles.root, xstyle)}
          >
            <SwitchPrimitive.Thumb
              {...stylex.props(styles.thumb)}
              data-slot="switch-thumb"
            />
          </SwitchPrimitive.Control>
          {children}
        </>
      )}
    </SwitchPrimitive.Root>
  )
}

export { SwitchPrimitive }
