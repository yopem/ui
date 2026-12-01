import type { StyleXStyle } from "@registry/lib/stylex"
import type { ReactNode } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

export interface FeedItem {
  id: string
  title: string
  summary: string
  author: string
  dateTime: string
  dateLabel: string
  href?: string
}

export interface FeedProps {
  title?: string
  items?: readonly FeedItem[]
}

export const feedStyles = stylex.create({
  list: { listStyleType: "''", margin: 0, padding: 0 },
  surface: {
    backgroundColor: tokens["--card"],
    border: `1px solid ${tokens["--card-border"]}`,
    borderRadius: tokens["--radius"],
    padding: `calc(${tokens["--spacing"]} * 5)`,
  },
  tight: { gap: tokens["--spacing"] },
  meta: {
    color: tokens["--muted-foreground"],
    fontSize: "0.8125rem",
  },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    color: tokens["--foreground"],
    fontFamily: tokens["--font-sans"],
    marginInline: "auto",
    maxInlineSize: "64rem",
    overflowWrap: "anywhere",
    padding: `calc(${tokens["--spacing"]} * 4)`,
  },
  title: {
    fontFamily: tokens["--font-heading"],
    fontSize: "1rem",
    fontWeight: 600,
    lineHeight: 1.35,
    margin: 0,
  },
  link: {
    color: "inherit",
    outline: {
      default: null,
      ":focus-visible": `2px solid ${tokens["--ring"]}`,
    },
    outlineOffset: 3,
    textDecoration: "underline",
    textUnderlineOffset: "0.2em",
  },
})

export function FeedFrame({
  title,
  isEmpty,
  children,
  xstyle,
}: {
  title: string
  isEmpty: boolean
  children: ReactNode
  xstyle?: StyleXStyle
}) {
  return (
    <section {...stylex.props(styles.root, xstyle)}>
      <Stack>
        <Heading>{title}</Heading>
        {isEmpty ? <Text xstyle={feedStyles.meta}>No updates.</Text> : children}
      </Stack>
    </section>
  )
}

export function FeedItemTitle({
  item,
  xstyle,
}: {
  item: FeedItem
  xstyle?: StyleXStyle
}) {
  return (
    <h3 {...stylex.props(styles.title, xstyle)}>
      {item.href ? (
        <a
          data-block-hover="link"
          {...stylex.props(styles.link)}
          href={item.href}
        >
          {item.title}
        </a>
      ) : (
        item.title
      )}
    </h3>
  )
}

export function FeedDate({ item }: { item: FeedItem }) {
  return (
    <time {...stylex.props(feedStyles.meta)} dateTime={item.dateTime}>
      {item.dateLabel}
    </time>
  )
}
