import type { StyleXStyle } from "@registry/lib/stylex"
import type { ReactNode } from "react"

import { Flex } from "@registry/components/ui/flex"
import { Prose } from "@registry/components/ui/prose"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

export interface BlogPostEntry {
  title: string
  description: string
  author: string
  dateTime: string
  dateLabel: string
  body?: ReactNode
}

const styles = stylex.create({
  article: {
    boxSizing: "border-box",
    color: tokens["--foreground"],
    fontFamily: tokens["--font-sans"],
    marginInline: "auto",
    maxInlineSize: "64rem",
    overflowWrap: "anywhere",
    padding: `calc(${tokens["--spacing"]} * 4)`,
  },
  intro: { gap: `calc(${tokens["--spacing"]} * 3)` },
  title: {
    fontSize: "clamp(1.75rem, 5vw, 3rem)",
    fontWeight: 600,
    lineHeight: 1.08,
    textWrap: "balance",
  },
  description: {
    color: tokens["--muted-foreground"],
    fontSize: "1.125rem",
    maxInlineSize: "58ch",
  },
  meta: {
    color: tokens["--muted-foreground"],
    fontSize: "0.875rem",
    flexWrap: "wrap",
    alignItems: "baseline",
    columnGap: `calc(${tokens["--spacing"]} * 3)`,
    rowGap: tokens["--spacing"],
  },
  body: {
    display: "grid",
    gap: `calc(${tokens["--spacing"]} * 4)`,
    alignContent: "start",
  },
})

export function BlogPostFrame({
  children,
  xstyle,
}: {
  children: ReactNode
  xstyle?: StyleXStyle
}) {
  return <article {...stylex.props(styles.article, xstyle)}>{children}</article>
}

export function BlogPostIntro({
  post,
  xstyle,
}: {
  post: BlogPostEntry
  xstyle?: StyleXStyle
}) {
  return (
    <Stack xstyle={[styles.intro, xstyle]}>
      <Heading xstyle={styles.title}>{post.title}</Heading>
      <Text xstyle={styles.description}>{post.description}</Text>
    </Stack>
  )
}

export function BlogPostByline({
  post,
  xstyle,
}: {
  post: BlogPostEntry
  xstyle?: StyleXStyle
}) {
  return (
    <Flex xstyle={[styles.meta, xstyle]}>
      <span>{post.author}</span>
      <time dateTime={post.dateTime}>{post.dateLabel}</time>
    </Flex>
  )
}

export function BlogPostBody({ children }: { children: ReactNode }) {
  return children == null ? null : (
    <Prose data-block-hover="prose" xstyle={styles.body}>
      {children}
    </Prose>
  )
}
