"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Toggle as TogglePrimitive } from "@ark-ui/react/toggle"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"

export const toggleSlotStyles = stylex.create({
  root: {
    alignItems: "center",
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    color: {
      default: tokens["--foreground"],
      "[data-state=on]": tokens["--accent-solid-foreground"],
    },
    cursor: "pointer",
    display: "inline-flex",
    flexShrink: 0,
    fontSize: {
      default: "1rem",
      "@media (min-width: 640px)": "0.875rem",
    },
    fontWeight: 500,
    gap: "0.5rem",
    justifyContent: "center",
    outline: "none",
    position: "relative",
    transitionProperty: "box-shadow",
    userSelect: "none",
    whiteSpace: "nowrap",
    backgroundColor: {
      default: "transparent",
      ":hover": tokens["--accent"],
      "[data-state=on]": tokens["--accent-solid"],
    },
    ":focus-visible": {
      boxShadow: `0 0 0 2px ${tokens["--ring"]}, 0 0 0 3px ${tokens["--background"]}`,
    },
    ":disabled": {
      opacity: 0.64,
      pointerEvents: "none",
    },
    "::after": {
      blockSize: {
        default: null,
        "@media (pointer: coarse)": "max(100%, 2.75rem)",
      },
      content: {
        default: null,
        "@media (pointer: coarse)": '""',
      },
      inlineSize: {
        default: null,
        "@media (pointer: coarse)": "max(100%, 2.75rem)",
      },
      inset: {
        default: null,
        "@media (pointer: coarse)": 0,
      },
      position: {
        default: null,
        "@media (pointer: coarse)": "absolute",
      },
    },
    borderEndEndRadius: {
      default: null,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="horizontal"] > [data-slot="toggle"]:not(:last-child))': 0,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="vertical"] > [data-slot="toggle"]:not(:last-child))': 0,
    },
    borderInlineEndWidth: {
      default: null,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="horizontal"] > [data-slot="toggle"]:not(:last-child))': 0,
    },
    borderStartEndRadius: {
      default: null,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="horizontal"] > [data-slot="toggle"]:not(:last-child))': 0,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="vertical"] > [data-slot="toggle"]:not(:first-child))': 0,
    },
    borderEndStartRadius: {
      default: null,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="horizontal"] > [data-slot="toggle"]:not(:first-child))': 0,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="vertical"] > [data-slot="toggle"]:not(:last-child))': 0,
    },
    borderInlineStartWidth: {
      default: null,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="horizontal"] > [data-slot="toggle"]:not(:first-child))': 0,
    },
    borderStartStartRadius: {
      default: null,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="horizontal"] > [data-slot="toggle"]:not(:first-child))': 0,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="vertical"] > [data-slot="toggle"]:not(:first-child))': 0,
    },
    borderBlockEndWidth: {
      default: null,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="vertical"] > [data-slot="toggle"]:not(:last-child))': 0,
    },
    borderBlockStartWidth: {
      default: null,
      ':is([data-slot="toggle-group"][data-variant="outline"][data-orientation="vertical"] > [data-slot="toggle"]:not(:first-child))': 0,
    },
  },
  sizeDefault: {
    blockSize: {
      default: "2.5rem",
      "@media (min-width: 640px)": "2.5rem",
    },
    minInlineSize: {
      default: "2.5rem",
      "@media (min-width: 640px)": "2.5rem",
    },
    paddingInline: "calc(0.5rem - 1px)",
  },
  sizeLarge: {
    blockSize: {
      default: "3rem",
      "@media (min-width: 640px)": "3rem",
    },
    minInlineSize: {
      default: "3rem",
      "@media (min-width: 640px)": "3rem",
    },
    paddingInline: "calc(0.625rem - 1px)",
  },
  sizeSmall: {
    blockSize: {
      default: "2rem",
      "@media (min-width: 640px)": "2rem",
    },
    minInlineSize: {
      default: "2rem",
      "@media (min-width: 640px)": "2rem",
    },
    paddingInline: "calc(0.375rem - 1px)",
  },
  default: {
    borderColor: "transparent",
  },
  outline: {
    backgroundColor: {
      default: tokens["--control-background"],
      ":hover": tokens["--accent"],
      "[data-state=on]": tokens["--accent-solid"],
    },
    borderColor: tokens["--input"],
    boxShadow: tokens["--shadow-sm"],
  },
})

export const toggleSizeStyles = {
  default: toggleSlotStyles.sizeDefault,
  lg: toggleSlotStyles.sizeLarge,
  sm: toggleSlotStyles.sizeSmall,
} as const

export const toggleVariantStyles = {
  default: toggleSlotStyles.default,
  outline: toggleSlotStyles.outline,
} as const

export interface ToggleVariantProps {
  className?: string
  size?: keyof typeof toggleSizeStyles
  variant?: keyof typeof toggleVariantStyles
}

export function toggleVariants({
  className,
  size = "default",
  variant = "default",
}: ToggleVariantProps = {}) {
  return clsx(
    stylex.props(
      toggleSlotStyles.root,
      toggleSizeStyles[size],
      toggleVariantStyles[variant],
    ).className,
    className,
  )
}

export function Toggle({
  xstyle: consumerXstyle,
  className,
  variant,
  size,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof TogglePrimitive.Root> &
    Omit<ToggleVariantProps, "className">
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      {...mergeStylexProps(
        stylexProps(
          className,
          toggleSlotStyles.root,
          toggleSizeStyles[size ?? "default"],
          toggleVariantStyles[variant ?? "default"],
          xstyle,
        ),
        props,
      )}
    />
  )
}

export { TogglePrimitive }
