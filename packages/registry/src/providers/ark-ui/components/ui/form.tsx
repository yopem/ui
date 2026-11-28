"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"

const FormPrimitive = ark.form

export function Form({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof FormPrimitive>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <FormPrimitive
      data-slot="form"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export { FormPrimitive }
