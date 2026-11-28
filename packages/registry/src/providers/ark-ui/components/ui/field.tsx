"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { Field as FieldPrimitive } from "@ark-ui/react/field"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    alignItems: "flex-start",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    tabSize: 4,
  },
  bordered: {
    borderColor: tokens["--border"],
    borderRadius: "var(--radius)",
    borderStyle: "solid",
    borderWidth: 1,
    padding: "1rem",
  },
  label: {
    alignItems: "center",
    color: tokens["--foreground"],
    display: "inline-flex",
    fontSize: { default: "0.875rem", "@media (min-width: 640px)": "0.75rem" },
    fontWeight: 500,
    gap: "0.5rem",
    lineHeight: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    opacity: { default: 1, "[data-disabled]": 0.64 },
  },
  item: { display: "flex" },
  description: {
    color: tokens["--muted-foreground"],
    fontSize: "0.75rem",
    lineHeight: "1rem",
  },
  error: {
    color: tokens["--destructive-foreground"],
    fontSize: "0.75rem",
    lineHeight: "1rem",
  },
})

export function Field({
  xstyle: consumerXstyle,
  className,
  bordered = false,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof FieldPrimitive.Root>,
  { bordered?: boolean }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <FieldPrimitive.Root
      data-slot="field"
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.root,
          bordered && styles.bordered,
          xstyle,
        ),
        props,
      )}
    />
  )
}

export function FieldLabel({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof FieldPrimitive.Label>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      {...mergeStylexProps(stylexProps(className, styles.label, xstyle), props)}
    />
  )
}

export function FieldItem({
  xstyle: consumerXstyle,
  className,
  value,
  ...props
}: StyleXComponentProps<ComponentProps<typeof ark.div>, { value: string }>) {
  return (
    <FieldPrimitive.Item value={value}>
      <ark.div
        data-slot="field-item"
        {...mergeStylexProps(
          stylexProps(className, styles.item, consumerXstyle),
          props,
        )}
      />
    </FieldPrimitive.Item>
  )
}

export function FieldDescription({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof FieldPrimitive.HelperText>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <FieldPrimitive.HelperText
      data-slot="field-description"
      {...mergeStylexProps(
        stylexProps(className, styles.description, xstyle),
        props,
      )}
    />
  )
}

export function FieldError({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof FieldPrimitive.ErrorText>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <FieldPrimitive.ErrorText
      data-slot="field-error"
      {...mergeStylexProps(stylexProps(className, styles.error, xstyle), props)}
    />
  )
}

export function FieldControl({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof FieldPrimitive.Input>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <FieldPrimitive.Input
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export const FieldValidity: typeof FieldPrimitive.Context =
  FieldPrimitive.Context

export { FieldPrimitive }
