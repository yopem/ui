"use client"

import type { StyleXComponentProps } from "@registry/lib/stylex"
import type { ComponentProps } from "react"

import { Pagination as PaginationPrimitive } from "@ark-ui/react/pagination"
import { mergeStylexProps, stylexProps } from "@registry/lib/stylex"
import {
  type Button,
  buttonVariants,
} from "@registry/providers/ark-ui/components/ui/button"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react"

const styles = stylex.create({
  root: {
    display: "flex",
    inlineSize: "100%",
    justifyContent: "center",
    marginInline: "auto",
  },
  content: {
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    gap: "0.5rem",
  },
  active: {
    "[data-selected]": {
      backgroundColor: tokens["--accent"],
      borderColor: "transparent",
      color: tokens["--accent-foreground"],
    },
  },
  compact: {
    "@media (max-width: 639px)": { aspectRatio: "1", padding: 0 },
  },
  previousIcon: {
    "@media (min-width: 640px)": { marginInlineStart: "-0.25rem" },
  },
  nextIcon: {
    "@media (min-width: 640px)": { marginInlineEnd: "-0.25rem" },
  },
  mobileHidden: {
    "@media (max-width: 639px)": { display: "none" },
  },
  ellipsis: {
    display: "flex",
    justifyContent: "center",
    minInlineSize: "1.75rem",
  },
  ellipsisIcon: {
    blockSize: { default: "1.25rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.25rem", "@media (min-width: 640px)": "1rem" },
  },
  visuallyHidden: {
    blockSize: 1,
    clip: "rect(0, 0, 0, 0)",
    clipPath: "inset(50%)",
    inlineSize: 1,
    margin: -1,
    overflow: "hidden",
    padding: 0,
    position: "absolute",
    whiteSpace: "nowrap",
  },
})

export function Pagination({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof PaginationPrimitive.Root>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <PaginationPrimitive.Root
      aria-label="pagination"

      data-slot="pagination"
      {...mergeStylexProps(stylexProps(className, styles.root, xstyle), props)}
    />
  )
}

export function PaginationContent({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<"ul">>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <ul
      data-slot="pagination-content"
      {...mergeStylexProps(
        stylexProps(className, styles.content, xstyle),
        props,
      )}
    />
  )
}

export function PaginationItem({
  xstyle: consumerXstyle,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<"li">>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <li
      data-slot="pagination-item"
      {...mergeStylexProps(stylexProps(className, xstyle), props)}
    />
  )
}

export type PaginationLinkProps = StyleXComponentProps<
  ComponentProps<typeof PaginationPrimitive.Item>,
  { size?: ComponentProps<typeof Button>["size"] }
>

export function PaginationLink({
  xstyle,
  className,
  size = "icon",
  ...props
}: PaginationLinkProps) {
  return (
    <PaginationPrimitive.Item
      data-slot="pagination-link"
      className={buttonVariants({
        className,
        size,
        variant: "ghost",
        xstyle: [styles.active, xstyle],
      })}
      {...props}
    />
  )
}

export function PaginationPrevious({
  xstyle,
  children,
  className,
  ...props
}: StyleXComponentProps<
  ComponentProps<typeof PaginationPrimitive.PrevTrigger>
>) {
  return (
    <PaginationPrimitive.PrevTrigger
      aria-label="Go to previous page"
      data-slot="pagination-link"
      className={buttonVariants({
        className,
        variant: "ghost",
        xstyle: [styles.compact, xstyle],
      })}
      {...props}
    >
      {children ?? (
        <>
          <ChevronLeftIcon {...stylex.props(styles.previousIcon)} />
          <span {...stylex.props(styles.mobileHidden)}>Previous</span>
        </>
      )}
    </PaginationPrimitive.PrevTrigger>
  )
}

export function PaginationNext({
  xstyle,
  children,
  className,
  ...props
}: StyleXComponentProps<
  ComponentProps<typeof PaginationPrimitive.NextTrigger>
>) {
  return (
    <PaginationPrimitive.NextTrigger
      aria-label="Go to next page"
      data-slot="pagination-link"
      className={buttonVariants({
        className,
        variant: "ghost",
        xstyle: [styles.compact, xstyle],
      })}
      {...props}
    >
      {children ?? (
        <>
          <span {...stylex.props(styles.mobileHidden)}>Next</span>
          <ChevronRightIcon {...stylex.props(styles.nextIcon)} />
        </>
      )}
    </PaginationPrimitive.NextTrigger>
  )
}

export function PaginationEllipsis({
  xstyle: consumerXstyle,
  children,
  className,
  ...restProps
}: StyleXComponentProps<ComponentProps<typeof PaginationPrimitive.Ellipsis>>) {
  const props = restProps
  const xstyle = consumerXstyle

  return (
    <PaginationPrimitive.Ellipsis
      aria-hidden

      data-slot="pagination-ellipsis"
      {...mergeStylexProps(
        stylexProps(className, styles.ellipsis, xstyle),
        props,
      )}
    >
      {children ?? (
        <>
          <MoreHorizontalIcon {...stylex.props(styles.ellipsisIcon)} />
          <span {...stylex.props(styles.visuallyHidden)}>More pages</span>
        </>
      )}
    </PaginationPrimitive.Ellipsis>
  )
}

export { PaginationPrimitive }
