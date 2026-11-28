"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Checkbox as CheckboxGroupPrimitive } from "@ark-ui/react/checkbox"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    alignItems: "start",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
})

export function CheckboxGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof CheckboxGroupPrimitive.Group>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <CheckboxGroupPrimitive.Group
      {...mergeStylexProps(stylexProps(className, styles.root, xstyle), props)}
    />
  )
}

export { CheckboxGroupPrimitive }
