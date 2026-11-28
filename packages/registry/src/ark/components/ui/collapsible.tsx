"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Collapsible as CollapsiblePrimitive } from "@ark-ui/react/collapsible"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  panel: {
    overflow: "hidden",
    transitionDuration: "200ms",
    transitionProperty: "height",
  },
})

export function Collapsible({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof CollapsiblePrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function CollapsibleTrigger({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof CollapsiblePrimitive.Trigger>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function CollapsiblePanel({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof CollapsiblePrimitive.Content>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <CollapsiblePrimitive.Content
      data-slot="collapsible-panel"
      {...mergeStylexProps(stylexProps(className, styles.panel, xstyle), props)}
    />
  )
}

export { CollapsiblePrimitive, CollapsiblePanel as CollapsibleContent }
