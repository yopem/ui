"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const ToolbarPrimitive = {
  Root: ark.div,
  Button: ark.button,
  Link: ark.a,
  Input: ark.input,
  Group: ark.div,
  Separator: ark.hr,
}

const styles = stylex.create({
  root: {
    backgroundColor: tokens["--card"],
    borderColor: tokens["--border"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    color: tokens["--card-foreground"],
    display: "flex",
    gap: "0.5rem",
    padding: "0.5rem",
    position: "relative",
  },
  group: { alignItems: "center", display: "flex", gap: "0.25rem" },
  separator: {
    backgroundColor: tokens["--border"],
    borderWidth: 0,
    flexShrink: 0,
  },
  horizontal: { blockSize: 1, inlineSize: "100%", marginBlock: "0.125rem" },
  vertical: { alignSelf: "stretch", inlineSize: 1, marginBlock: "0.375rem" },
})

export function Toolbar({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Root
      role="toolbar"
      data-slot="toolbar"
      {...mergeStylexProps(stylexProps(className, styles.root, xstyle), props)}
    />
  )
}

export function ToolbarButton({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Button>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Button
      type="button"
      data-slot="toolbar-button"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ToolbarLink({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Link>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ToolbarInput({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Input>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Input
      data-slot="toolbar-input"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function ToolbarGroup({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof ToolbarPrimitive.Group>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      {...mergeStylexProps(stylexProps(className, styles.group, xstyle), props)}
    />
  )
}

export function ToolbarSeparator({
  xstyle: consumerXstyle,
  className,
  orientation = "vertical",
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof ToolbarPrimitive.Separator>,
  { orientation?: "horizontal" | "vertical" }
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      aria-orientation={orientation}
      data-orientation={orientation}
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.separator,
          orientation === "horizontal" ? styles.horizontal : styles.vertical,
          xstyle,
        ),
        props,
      )}
    />
  )
}

export { ToolbarPrimitive }
