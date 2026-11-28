"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    color: tokens["--accent-foreground"],
    textDecorationLine: "underline",
    textUnderlineOffset: "0.2em",
  },
})

export type LinkProps = StyleXComponentProps<ComponentProps<typeof ark.a>>

export function Link({
  xstyle: consumerXstyle,
  className,
  asChild,
  ...restProps
}: LinkProps) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.root, xstyle),
    "data-slot": "link",
  }

  return <ark.a asChild={asChild} {...defaultProps} {...props} />
}
