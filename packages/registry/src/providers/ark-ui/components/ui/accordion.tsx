"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { ark } from "@ark-ui/react"
import { Accordion as AccordionPrimitive } from "@ark-ui/react/accordion"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ChevronDownIcon } from "lucide-react"

const styles = stylex.create({
  item: {
    borderBlockEndColor: tokens["--border"],
    borderBlockEndStyle: "solid",
    borderBlockEndWidth: 1,
    ":last-child": { borderBlockEndWidth: 0 },
  },
  header: { display: "flex" },
  trigger: {
    alignItems: "flex-start",
    borderRadius: tokens["--radius"],
    cursor: "pointer",
    display: "flex",
    flex: 1,
    fontSize: "0.875rem",
    fontWeight: 500,
    gap: "1rem",
    justifyContent: "space-between",
    lineHeight: "1.25rem",
    outline: "none",
    paddingBlock: "1rem",
    textAlign: "start",
    transitionDuration: "150ms",
    transitionProperty: "all",
    ":hover": { color: tokens["--accent-foreground"] },
    ":disabled": { opacity: 0.64, pointerEvents: "none" },
    ":focus-visible": { boxShadow: `0 0 0 3px ${tokens["--ring"]}` },
  },
  indicator: {
    transform: {
      default: "translateY(0.125rem)",
      ':is([data-slot="accordion-trigger"][data-state=open] [data-slot="accordion-indicator"])':
        "translateY(0.125rem) rotate(180deg)",
    },
    blockSize: "1rem",
    flexShrink: 0,
    opacity: 0.8,
    pointerEvents: "none",
    transitionDuration: "200ms",
    transitionProperty: "transform",
    transitionTimingFunction: "ease-in-out",
    inlineSize: "1rem",
  },
  panel: {
    color: tokens["--muted-foreground"],
    fontSize: "0.875rem",
    lineHeight: "1.25rem",
    overflow: "hidden",
    transitionDuration: "200ms",
    transitionProperty: "height",
    transitionTimingFunction: "ease-in-out",
  },
  panelContent: { paddingBlockEnd: "1rem", paddingBlockStart: 0 },
})

export function Accordion({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof AccordionPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export function AccordionItem({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof AccordionPrimitive.Item>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      {...mergeStylexProps(stylexProps(className, styles.item, xstyle), props)}
    />
  )
}

export function AccordionTrigger({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof AccordionPrimitive.ItemTrigger>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ark.h3 data-slot="accordion-header" {...stylex.props(styles.header)}>
      <AccordionPrimitive.ItemTrigger
        asChild={asChild}
        data-slot="accordion-trigger"
        {...mergeStylexProps(
          stylexProps(className, styles.trigger, xstyle),
          props,
        )}
      >
        {asChild ? (
          children
        ) : (
          <>
            {children}
            <ChevronDownIcon
              aria-hidden="true"
              {...stylex.props(styles.indicator)}
              data-slot="accordion-indicator"
            />
          </>
        )}
      </AccordionPrimitive.ItemTrigger>
    </ark.h3>
  )
}

export function AccordionPanel({
  xstyle: consumerXstyle,
  className,
  asChild,
  children,
  ...restProps
}: StyleXComponentProps<
  ComponentProps<typeof AccordionPrimitive.ItemContent>
>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <AccordionPrimitive.ItemContent
      asChild={asChild}
      data-slot="accordion-panel"
      {...mergeStylexProps(stylexProps(className, styles.panel, xstyle), props)}
    >
      {asChild ? (
        children
      ) : (
        <ark.div {...stylex.props(styles.panelContent)}>{children}</ark.div>
      )}
    </AccordionPrimitive.ItemContent>
  )
}

export { AccordionPrimitive, AccordionPanel as AccordionContent }
