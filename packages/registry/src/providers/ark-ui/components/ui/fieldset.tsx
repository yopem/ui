"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Fieldset as FieldsetPrimitive } from "@ark-ui/react/fieldset"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  bordered: {
    borderColor: tokens["--border"],
    borderRadius: "var(--radius)",
    borderStyle: "solid",
    borderWidth: 1,
    padding: "1rem",
  },
  legend: {
    color: tokens["--foreground"],
    fontSize: "0.875rem",
    fontWeight: 500,
  },
})

export function Fieldset({
  xstyle: consumerXstyle,
  className,
  bordered = false,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof FieldsetPrimitive.Root>,
  { bordered?: boolean }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      {...mergeStylexProps(
        stylexProps(className, bordered && styles.bordered, xstyle),
        props,
      )}
    />
  )
}

export function FieldsetLegend({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof FieldsetPrimitive.Legend>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <FieldsetPrimitive.Legend
      data-slot="fieldset-legend"
      {...mergeStylexProps(
        stylexProps(className, styles.legend, xstyle),
        props,
      )}
    />
  )
}

export { FieldsetPrimitive }
