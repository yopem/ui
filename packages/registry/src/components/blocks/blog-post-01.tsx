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

const example: BlogPostEntry = {
  title: "A morning at the print shop",
  description:
    "The work starts long before the first page comes off the press.",
  author: "Mina Park",
  dateTime: "2026-06-18",
  dateLabel: "June 18, 2026",
  body: (
    <>
      <Text>
        The first proof had a crooked line. Jo loosened the frame, moved the
        type, and pulled a second sheet. This time the line sat square against
        the edge.
      </Text>
      <Text>
        At noon we set the last sheet on the drying rack. The press went quiet,
        but we left the door open to air the room.
      </Text>
    </>
  ),
}

const styles = stylex.create({
  root: { maxInlineSize: "42rem" },
  content: { gap: `calc(${tokens["--spacing"]} * 6)` },
  byline: {
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
    paddingBlockEnd: `calc(${tokens["--spacing"]} * 4)`,
  },
})

export function BlogPost01({ post = example }: { post?: BlogPostEntry } = {}) {
  return (
    <BlogPostFrame xstyle={styles.root}>
      <Stack xstyle={styles.content}>
        <BlogPostIntro post={post} />
        <BlogPostByline post={post} xstyle={styles.byline} />
        <BlogPostBody>{post.body}</BlogPostBody>
      </Stack>
    </BlogPostFrame>
  )
}
