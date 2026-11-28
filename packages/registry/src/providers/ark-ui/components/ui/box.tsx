"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { JSX } from "react"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"

export type BoxElement = keyof JSX.IntrinsicElements

export type BoxProps = StyleXComponentProps<ComponentProps<typeof ark.div>>

export function Box({ asChild, xstyle, className, ...props }: BoxProps) {
  return (
    <ark.div
      asChild={asChild}
      {...mergeStylexProps(
        { ...stylexProps(className, xstyle), "data-slot": "box" },
        props,
      )}
    />
  )
}
