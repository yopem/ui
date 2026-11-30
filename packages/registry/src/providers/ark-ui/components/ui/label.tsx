"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    alignItems: "center",
    color: tokens["--foreground"],
    display: "inline-flex",
    fontSize: { default: "0.875rem", "@media (min-width: 640px)": "0.75rem" },
    fontWeight: 500,
    gap: "0.5rem",
    lineHeight: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
  },
})

export function Label({
  xstyle: consumerXstyle,
  className,
  asChild,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ark.label>>) {
  const props = restProps
  const xstyle = consumerXstyle

  const defaultProps = {
    ...stylexProps(className, styles.root, xstyle),
    "data-slot": "label",
  }

  return <ark.label asChild={asChild} {...defaultProps} {...props} />
}
