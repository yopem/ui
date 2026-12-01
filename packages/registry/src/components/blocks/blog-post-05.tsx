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

type ReleasePost = BlogPostEntry & {
  version?: string
  changes?: readonly { id: string; title: string; description: string }[]
}

const example: ReleasePost = {
  title: "The map works without a signal",
  description: "Save the current route before you leave home.",
  author: "Map team",
  dateTime: "2026-06-22",
  dateLabel: "June 22, 2026",
  version: "Version 1.4",
  changes: [
    {
      id: "offline",
      title: "Offline routes",
      description:
        "Open a saved route and its stop list without a network connection.",
    },
    {
      id: "print",
      title: "Print view",
      description:
        "Print one route per sheet with the stop names below the map.",
    },
    {
      id: "names",
      title: "New stop names",
      description: "Three stops now use the names printed on their signs.",
    },
  ],
  body: (
    <Text>
      Download a fresh copy if you saved a route before this release. The new
      copy includes the stop list.
    </Text>
  ),
}

const styles = stylex.create({
  root: { maxInlineSize: "50rem" },
  banner: {
    backgroundColor: tokens["--primary"],
    color: tokens["--primary-foreground"],
    borderRadius: tokens["--radius"],
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
    paddingInline: `calc(${tokens["--spacing"]} * 4)`,
    fontFamily: tokens["--font-mono"],
    fontSize: "0.875rem",
  },
  content: { gap: `calc(${tokens["--spacing"]} * 5)` },
  list: {
    margin: 0,
    paddingInlineStart: `calc(${tokens["--spacing"]} * 5)`,
  },
  change: {
    borderBlockStart: `1px solid ${tokens["--border"]}`,
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
    paddingInlineStart: tokens["--spacing"],
  },
  changeTitle: { fontWeight: 600 },
  changeDescription: { color: tokens["--muted-foreground"] },
})

export function BlogPost05({ post = example }: { post?: ReleasePost } = {}) {
  return (
    <BlogPostFrame xstyle={styles.root}>
      <Stack xstyle={styles.content}>
        {post.version && <Text xstyle={styles.banner}>{post.version}</Text>}
        <BlogPostIntro post={post} />
        <BlogPostByline post={post} />
        <BlogPostBody>{post.body}</BlogPostBody>
        {post.changes && post.changes.length > 0 && (
          <ul {...stylex.props(styles.list)}>
            {post.changes.map((change) => (
              <li key={change.id} {...stylex.props(styles.change)}>
                <Text xstyle={styles.changeTitle}>{change.title}</Text>
                <Text xstyle={styles.changeDescription}>
                  {change.description}
                </Text>
              </li>
            ))}
          </ul>
        )}
      </Stack>
    </BlogPostFrame>
  )
}
