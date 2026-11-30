"use client"

import type { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { Context, ComponentProps } from "react"

import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { Separator } from "@registry/providers/base-ui/components/ui/separator"
import {
  Toggle as ToggleComponent,
  type ToggleVariantProps,
} from "@registry/providers/base-ui/components/ui/toggle"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { createContext, useContext, useState } from "react"

const styles = stylex.create({
  root: { display: "flex", inlineSize: "fit-content" },
  horizontal: { flexDirection: "row" },
  vertical: { flexDirection: "column" },
  default: {
    backgroundColor: tokens["--muted"],
    borderRadius: tokens["--radius"],
    gap: "0.25rem",
    padding: "0.25rem",
  },
  outline: { gap: 0 },
  separator: {
    backgroundColor: tokens["--input"],
    pointerEvents: "none",
    position: "relative",
  },
})

export const ToggleGroupContext: Context<ToggleVariantProps> =
  createContext<ToggleVariantProps>({
    size: "default",
    variant: "default",
  })

export function ToggleGroup({
  xstyle: consumerXstyle,
  className,
  variant = "default",
  size = "default",
  orientation = "horizontal",
  children,
  ...restProps
}: StyleXComponentProps<
  ToggleGroupPrimitive.Props & Omit<ToggleVariantProps, "className">
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const [contextValue, setContextValue] = useState({ size, variant })

  if (contextValue.size !== size || contextValue.variant !== variant) {
    setContextValue({ size, variant })
  }

  return (
    <ToggleGroupPrimitive
      data-size={size}
      data-slot="toggle-group"
      data-variant={variant}
      orientation={orientation}
      {...mergeStylexProps(
        stylexProps(
          className,
          styles.root,
          orientation === "horizontal" ? styles.horizontal : styles.vertical,
          variant === "default" ? styles.default : styles.outline,
          xstyle,
        ),
        props,
      )}
    >
      <ToggleGroupContext.Provider value={contextValue}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

export function ToggleGroupItem({
  xstyle: consumerXstyle,
  className,
  children,
  variant,
  size,
  ...restProps
}: StyleXComponentProps<
  TogglePrimitive.Props & Omit<ToggleVariantProps, "className">
>) {
  const props = restProps
  const xstyle = consumerXstyle

  const context = useContext(ToggleGroupContext)
  const resolvedVariant = context.variant ?? variant
  const resolvedSize = context.size ?? size

  return (
    <ToggleComponent
      className={className}
      xstyle={xstyle}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      size={resolvedSize}
      variant={resolvedVariant}
      {...props}
    >
      {children}
    </ToggleComponent>
  )
}

export function ToggleGroupSeparator({
  xstyle: consumerXstyle,
  className,
  orientation = "vertical",
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof Separator>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <Separator
      className={className}
      xstyle={[styles.separator, xstyle]}
      orientation={orientation}
      {...props}
    />
  )
}

export { ToggleGroupPrimitive }
