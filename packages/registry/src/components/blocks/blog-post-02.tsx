import type { ReactNode } from "react"

import { Figcaption } from "@registry/components/ui/figcaption"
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

type CoverPost = BlogPostEntry & { cover?: ReactNode; caption?: string }

const styles = stylex.create({
  content: { alignItems: "center", gap: `calc(${tokens["--spacing"]} * 6)` },
  intro: { alignItems: "center", textAlign: "center" },
  byline: { justifyContent: "center" },
  figure: { inlineSize: "100%", minInlineSize: 0, margin: 0 },
  artwork: {
    display: "block",
    inlineSize: "100%",
    blockSize: "auto",
    borderRadius: tokens["--radius"],
    backgroundColor: tokens["--muted"],
  },
  river: { fill: tokens["--border"] },
  route: { fill: "none", stroke: tokens["--accent-solid"], strokeWidth: 4 },
  stop: {
    fill: tokens["--background"],
    stroke: tokens["--accent-solid"],
    strokeWidth: 4,
  },
  caption: { marginBlockStart: `calc(${tokens["--spacing"]} * 2)` },
})

const example: CoverPost = {
  title: "Follow the river to the ferry",
  description:
    "Three stops on a walk from the rail bridge to the east landing.",
  author: "Nadia Moss",
  dateTime: "2026-06-19",
  dateLabel: "June 19, 2026",
  cover: (
    <svg
      aria-hidden="true"
      viewBox="0 0 720 250"
      {...stylex.props(styles.artwork)}
    >
      <path
        d="M0 150C100 148 158 78 245 81S399 211 499 211 633 116 720 111V64C613 70 569 157 491 156S339 29 246 25 83 106 0 104Z"
        {...stylex.props(styles.river)}
      />
      <path
        d="M110 179C168 158 205 126 262 130S402 235 492 232 594 203 622 181"
        {...stylex.props(styles.route)}
      />
      <circle cx="110" cy="179" r="8" {...stylex.props(styles.stop)} />
      <circle cx="317" cy="149" r="8" {...stylex.props(styles.stop)} />
      <circle cx="622" cy="181" r="8" {...stylex.props(styles.stop)} />
    </svg>
  ),
  caption: "Map sketch of the path along the river.",
  body: (
    <>
      <Text>
        Start at the rail bridge and follow the path past the boat sheds. The
        first bench faces the water. At low tide you can see the stone steps of
        the old landing.
      </Text>
      <Text>
        Keep to the river after the boat sheds. The path turns east at the last
        bench and ends at the ferry gate.
      </Text>
    </>
  ),
}

export function BlogPost02({ post = example }: { post?: CoverPost } = {}) {
  return (
    <BlogPostFrame>
      <Stack xstyle={styles.content}>
        <BlogPostIntro post={post} xstyle={styles.intro} />
        <BlogPostByline post={post} xstyle={styles.byline} />
        {post.cover != null && (
          <figure {...stylex.props(styles.figure)}>
            {post.cover}
            {post.caption && (
              <Figcaption xstyle={styles.caption}>{post.caption}</Figcaption>
            )}
          </figure>
        )}
        <BlogPostBody>{post.body}</BlogPostBody>
      </Stack>
    </BlogPostFrame>
  )
}
