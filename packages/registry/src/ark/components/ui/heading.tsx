"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  root: {
    color: tokens["--foreground"],
    fontFamily: tokens["--font-heading"],
    fontSize: {
      default: "1.5rem",
      ":is(h1)": "2.25rem",
      ":is(h3)": "1.25rem",
      ":is(h4)": "1.125rem",
      ":is(h5)": "1rem",
      ":is(h6)": "0.875rem",
    },
    fontWeight: 400,
    lineHeight: 1.25,
    margin: 0,
    letterSpacing: "-0.02em",
  },
})

export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

export type HeadingProps = StyleXComponentProps<ComponentProps<typeof ark.h2>>

export function Heading({
  asChild,
  xstyle: consumerXstyle,
  className,
  ...restProps
}: HeadingProps) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.h2
      asChild={asChild}
      {...mergeStylexProps(
        {
          ...stylexProps(className, styles.root, xstyle),
          "data-slot": "heading",
        },
        props,
      )}
    />
  )
}
