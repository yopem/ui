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

type FieldNotePost = BlogPostEntry & { label?: string }

const example: FieldNotePost = {
  label: "Field notes",
  title: "Count birds before the park opens",
  description: "Use the same route and count from the same stops each week.",
  author: "Lea Ortiz",
  dateTime: "2026-06-20",
  dateLabel: "June 20, 2026",
  body: (
    <>
      <Text>
        We start at the pond just after sunrise. At each stop, we record every
        bird we can identify in five minutes.
      </Text>
      <Text>
        Listen before you turn to look. A bird in the reeds may call more than
        once without moving. Record it once unless you hear a second bird call
        at the same time.
      </Text>
      <Text>
        Note the weather and start time. This gives the next team a record of
        the conditions during the count.
      </Text>
    </>
  ),
}

const styles = stylex.create({
  columns: {
    flexWrap: "wrap",
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 6)`,
  },
  header: {
    boxSizing: "border-box",
    flex: "1 1 16rem",
    minInlineSize: 0,
    backgroundColor: tokens["--muted"],
    borderRadius: tokens["--radius"],
    padding: `calc(${tokens["--spacing"]} * 6)`,
  },
  label: { color: tokens["--muted-foreground"], fontSize: "0.875rem" },
  byline: { flexDirection: "column", alignItems: "start" },
  body: { flex: "2 1 25rem", minInlineSize: 0 },
})

export function BlogPost03({ post = example }: { post?: FieldNotePost } = {}) {
  return (
    <BlogPostFrame>
      <Flex xstyle={styles.columns}>
        <Stack xstyle={styles.header}>
          {post.label && <Text xstyle={styles.label}>{post.label}</Text>}
          <BlogPostIntro post={post} />
          <BlogPostByline post={post} xstyle={styles.byline} />
        </Stack>
        {post.body != null && (
          <Stack xstyle={styles.body}>
            <BlogPostBody>{post.body}</BlogPostBody>
          </Stack>
        )}
      </Flex>
    </BlogPostFrame>
  )
}
