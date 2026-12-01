import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import {
  Avatar,
  AvatarFallback,
} from "@registry/providers/base-ui/components/ui/avatar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FeedItem, FeedProps } from "./feed-shared"

import { FeedDate, FeedFrame, FeedItemTitle, feedStyles } from "./feed-shared"

const messages = [
  {
    id: "shelf",
    title: "A shelf for field guides",
    summary: "Could we keep the bird and plant guides next to the front door?",
    author: "Sam Reed",
    dateTime: "2026-06-18",
    dateLabel: "June 18",
  },
  {
    id: "space",
    title: "Space by the sign-in book",
    summary: "The low shelf is empty. Visitors can reach it from either side.",
    author: "Lea Ortiz",
    dateTime: "2026-06-18",
    dateLabel: "June 18",
  },
  {
    id: "labels",
    title: "Label samples ready",
    summary: "I printed two samples for our next open day.",
    author: "Tari Okafor",
    dateTime: "2026-06-19",
    dateLabel: "June 19",
  },
] satisfies readonly FeedItem[]

const initials = new Intl.Segmenter()

const styles = stylex.create({
  root: { maxInlineSize: "44rem" },
  messages: { display: "grid", gap: `calc(${tokens["--spacing"]} * 3)` },
  message: {
    alignItems: "start",
    gap: `calc(${tokens["--spacing"]} * 3)`,
  },
  bubble: { flex: 1, minInlineSize: 0 },
  meta: {
    flexWrap: "wrap",
    gap: `calc(${tokens["--spacing"]} * 2)`,
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  author: { fontWeight: 600, fontSize: "0.875rem" },
})

export function Feed05({
  title = "Workshop discussion",
  items = messages,
}: FeedProps = {}) {
  return (
    <FeedFrame title={title} isEmpty={items.length === 0} xstyle={styles.root}>
      <ul {...stylex.props(feedStyles.list, styles.messages)}>
        {items.map((item) => (
          <li key={item.id}>
            <Flex xstyle={styles.message}>
              <Avatar aria-hidden="true">
                <AvatarFallback>
                  {initials.segment(item.author.trim()).containing(0)?.segment}
                </AvatarFallback>
              </Avatar>
              <Stack
                xstyle={[feedStyles.surface, feedStyles.tight, styles.bubble]}
              >
                <Flex xstyle={styles.meta}>
                  <Text xstyle={styles.author}>{item.author}</Text>
                  <FeedDate item={item} />
                </Flex>
                <FeedItemTitle item={item} />
                <Text>{item.summary}</Text>
              </Stack>
            </Flex>
          </li>
        ))}
      </ul>
    </FeedFrame>
  )
}
