"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps, Context } from "react"

import { NumberInput as NumberFieldPrimitive } from "@ark-ui/react/number-input"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { MinusIcon, PlusIcon } from "lucide-react"
import { createContext, useId, useState } from "react"

const styles = stylex.create({
  root: {
    alignItems: "start",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    inlineSize: "fit-content",
    maxInlineSize: "100%",
    lineHeight: {
      default: null,
      ':is([data-slot="group"] *)': "1.5rem",
      "@media (min-width: 640px)": {
        default: null,
        ':is([data-slot="group"] *)': "1.25rem",
      },
    },
    flexBasis: {
      default: null,
      ':is([data-slot="group"][data-orientation="horizontal"] > [data-slot="number-field"])':
        "15.1875rem",
      "@media (min-width: 640px)": {
        default: null,
        ':is([data-slot="group"][data-orientation="horizontal"] > [data-slot="number-field"])':
          "14.625rem",
      },
    },
  },
  fullWidth: {
    inlineSize: "100%",
  },
  group: {
    backgroundClip: "padding-box",
    backgroundColor: tokens["--control-background"],
    borderColor: tokens["--input"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: tokens["--shadow-sm"],
    color: tokens["--foreground"],
    display: "flex",
    fontSize: {
      default: "1rem",
      "@media (min-width: 640px)": "0.875rem",
    },
    inlineSize: "100%",
    justifyContent: "space-between",
    opacity: {
      default: 1,
      "[data-disabled]": 0.64,
    },
    pointerEvents: {
      default: "auto",
      "[data-disabled]": "none",
    },
    position: "relative",
    transitionProperty: "box-shadow",
    ":focus-within": {
      borderColor: tokens["--ring"],
      boxShadow: `0 0 0 3px color-mix(in oklab, var(--ring, currentColor) 24%, transparent)`,
    },
  },
  stepper: {
    alignItems: "center",
    cursor: "pointer",
    display: "flex",
    flexShrink: 0,
    justifyContent: "center",
    paddingInline: "calc(0.75rem - 1px)",
    position: "relative",
    transitionProperty: "color, background-color",
    backgroundColor: {
      default: "transparent",
      ":hover": tokens["--accent"],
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
  },
  decrement: {
    borderEndStartRadius: "calc(var(--radius) - 1px)",
    borderStartStartRadius: "calc(var(--radius) - 1px)",
  },
  increment: {
    borderEndEndRadius: "calc(var(--radius) - 1px)",
    borderStartEndRadius: "calc(var(--radius) - 1px)",
  },
  input: {
    backgroundColor: "transparent",
    blockSize: {
      default: "2.375rem",
      "@media (min-width: 640px)": {
        default: "2.375rem",
        ':is([data-slot="number-field"][data-size="sm"] [data-slot="number-field-input"])':
          "1.875rem",
        ':is([data-slot="number-field"][data-size="lg"] [data-slot="number-field-input"])':
          "2.875rem",
      },
      ':is([data-slot="number-field"][data-size="sm"] [data-slot="number-field-input"])':
        "1.875rem",
      ':is([data-slot="number-field"][data-size="lg"] [data-slot="number-field-input"])':
        "2.875rem",
    },
    color: tokens["--foreground"],
    flexGrow: 1,
    fontVariantNumeric: "tabular-nums",
    inlineSize: "4.5rem",
    minInlineSize: 0,
    lineHeight: {
      default: "2.375rem",
      "@media (min-width: 640px)": {
        default: "2.375rem",
        ':is([data-slot="number-field"][data-size="sm"] [data-slot="number-field-input"])':
          "1.875rem",
        ':is([data-slot="number-field"][data-size="lg"] [data-slot="number-field-input"])':
          "2.875rem",
      },
      ':is([data-slot="number-field"][data-size="sm"] [data-slot="number-field-input"])':
        "1.875rem",
      ':is([data-slot="number-field"][data-size="lg"] [data-slot="number-field-input"])':
        "2.875rem",
    },

    outline: "none",
    paddingInline: {
      default: "calc(0.75rem - 1px)",
      ':is([data-slot="number-field"][data-size="sm"] [data-slot="number-field-input"])':
        "calc(0.625rem - 1px)",
    },
    textAlign: "center",
  },
  scrubArea: {
    cursor: "ew-resize",
    display: "flex",
  },
  scrubLabel: {
    cursor: "ew-resize",
  },
  cursor: {
    filter: "drop-shadow(0 1px 1px var(--muted-foreground))",
  },
  icon: {
    blockSize: {
      default: "1.125rem",
      "@media (min-width: 640px)": "1rem",
    },
    inlineSize: {
      default: "1.125rem",
      "@media (min-width: 640px)": "1rem",
    },
    flexShrink: 0,
    pointerEvents: "none",
  },
})

export const NumberFieldContext: Context<{ fieldId: string } | null> =
  createContext<{ fieldId: string } | null>(null)

export function NumberField({
  xstyle: consumerXstyle,
  id,
  className,
  size = "default",
  fullWidth = false,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof NumberFieldPrimitive.Root>,
  {
    size?: "sm" | "default" | "lg"
    fullWidth?: boolean
  }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const generatedId = useId()
  const fieldId = id ?? generatedId
  const [contextValue, setContextValue] = useState({ fieldId })

  if (contextValue.fieldId !== fieldId) setContextValue({ fieldId })

  return (
    <NumberFieldContext.Provider value={contextValue}>
      <NumberFieldPrimitive.Root
        data-size={size}
        data-slot="number-field"
        id={fieldId}
        {...mergeStylexProps(
          stylexProps(
            className,
            styles.root,
            fullWidth && styles.fullWidth,
            xstyle,
          ),
          props,
        )}
      />
    </NumberFieldContext.Provider>
  )
}

export function NumberFieldGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof NumberFieldPrimitive.Control>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <NumberFieldPrimitive.Control
      data-slot="number-field-group"
      {...mergeStylexProps(stylexProps(className, styles.group, xstyle), props)}
    />
  )
}

export function NumberFieldDecrement({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof NumberFieldPrimitive.DecrementTrigger>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <NumberFieldPrimitive.DecrementTrigger
      asChild={asChild}
      data-slot="number-field-decrement"
      {...mergeStylexProps(
        stylexProps(className, styles.stepper, styles.decrement, xstyle),
        props,
      )}
    >
      {asChild
        ? children
        : (children ?? <MinusIcon {...stylex.props(styles.icon)} />)}
    </NumberFieldPrimitive.DecrementTrigger>
  )
}

export function NumberFieldIncrement({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof NumberFieldPrimitive.IncrementTrigger>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <NumberFieldPrimitive.IncrementTrigger
      asChild={asChild}
      data-slot="number-field-increment"
      {...mergeStylexProps(
        stylexProps(className, styles.stepper, styles.increment, xstyle),
        props,
      )}
    >
      {asChild
        ? children
        : (children ?? <PlusIcon {...stylex.props(styles.icon)} />)}
    </NumberFieldPrimitive.IncrementTrigger>
  )
}

export function NumberFieldInput({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof NumberFieldPrimitive.Input>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <NumberFieldPrimitive.Input
      data-slot="number-field-input"
      {...mergeStylexProps(stylexProps(className, styles.input, xstyle), props)}
    />
  )
}

export function NumberFieldScrubArea({
  xstyle: consumerXstyle,
  className,
  label,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof NumberFieldPrimitive.Scrubber>,
  { label?: string }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <NumberFieldPrimitive.Scrubber
      asChild={asChild}
      data-slot="number-field-scrub-area"
      {...mergeStylexProps(
        stylexProps(className, styles.scrubArea, xstyle),
        props,
      )}
    >
      {asChild ? (
        children
      ) : (
        <NumberFieldPrimitive.Label {...stylex.props(styles.scrubLabel)}>
          {label}
        </NumberFieldPrimitive.Label>
      )}
    </NumberFieldPrimitive.Scrubber>
  )
}

export function CursorGrowIcon({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<"svg">>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <svg
      aria-hidden="true"
      fill="black"
      height="14"
      stroke="white"
      viewBox="0 0 24 14"
      width="26"
      xmlns="http://www.w3.org/2000/svg"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    >
      <path d="M19.5 5.5L6.49737 5.51844V2L1 6.9999L6.5 12L6.49737 8.5L19.5 8.5V12L25 6.9999L19.5 2V5.5Z" />
    </svg>
  )
}

export { NumberFieldPrimitive }
