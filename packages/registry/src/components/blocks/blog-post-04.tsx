import { Blockquote } from "@registry/components/ui/blockquote"
import { Figcaption } from "@registry/components/ui/figcaption"
import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { BlogPostEntry } from "./blog-post-shared"

import {
  BlogPostBody,
  BlogPostByline,
  BlogPostFrame,
  BlogPostIntro,
} from "./blog-post-shared"

type InterviewPost = BlogPostEntry & {
  quote?: { text: string; attribution?: string }
}

const example: InterviewPost = {
  title: "Bring the broken lamp",
  description:
    "A repair volunteer explains what happens at the Saturday table.",
  author: "Tari Okafor",
  dateTime: "2026-06-16",
  dateLabel: "June 16, 2026",
  quote: {
    text: "We show you what we check, so you know where to start next time.",
    attribution: "Jo Sato, repair volunteer",
  },
  body: (
    <>
      <Text>
        Jo works at the first table inside the hall. There is a tray for small
        parts and a second chair for the person who brought the item.
      </Text>
      <Text>
        Tell the volunteer when the item last worked and what changed. If you
        have the manual or a loose part, bring it with you.
      </Text>
    </>
  ),
}

const styles = stylex.create({
  content: { gap: `calc(${tokens["--spacing"]} * 7)` },
  columns: {
    flexWrap: "wrap",
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 6)`,
  },
  body: { flex: "2 1 24rem", minInlineSize: 0 },
  figure: {
    flex: "1 1 14rem",
    margin: 0,
    minInlineSize: 0,
  },
  quote: { fontSize: "1.375rem", lineHeight: 1.4, marginBlock: 0 },
  attribution: { marginBlockStart: `calc(${tokens["--spacing"]} * 2)` },
})

export function BlogPost04({ post = example }: { post?: InterviewPost } = {}) {
  return (
    <BlogPostFrame>
      <Stack xstyle={styles.content}>
        <Stack>
          <BlogPostIntro post={post} />
          <BlogPostByline post={post} />
        </Stack>
        <Flex xstyle={styles.columns}>
          {post.body != null && (
            <Stack xstyle={styles.body}>
              <BlogPostBody>{post.body}</BlogPostBody>
            </Stack>
          )}
          {post.quote && (
            <figure {...stylex.props(styles.figure)}>
              <Blockquote xstyle={styles.quote}>{post.quote.text}</Blockquote>
              {post.quote.attribution && (
                <Figcaption xstyle={styles.attribution}>
                  {post.quote.attribution}
                </Figcaption>
              )}
            </figure>
          )}
        </Flex>
      </Stack>
    </BlogPostFrame>
  )
}
