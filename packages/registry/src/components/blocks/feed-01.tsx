import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FeedItem, FeedProps } from "./feed-shared"

import { FeedDate, FeedFrame, FeedItemTitle, feedStyles } from "./feed-shared"

const updates = [
  {
    id: "review",
    title: "Proof ready for review",
    summary: "Check the station names before we send the map to print.",
    author: "Mina Park",
    dateTime: "2026-06-18",
    dateLabel: "June 18",
  },
  {
    id: "labels",
    title: "Stop labels checked",
    summary: "The map now uses the names printed on each stop sign.",
    author: "Alex Chen",
    dateTime: "2026-06-16",
    dateLabel: "June 16",
  },
  {
    id: "route",
    title: "Route survey complete",
    summary: "The team recorded travel times between all six stops.",
    author: "Mina Park",
    dateTime: "2026-06-12",
    dateLabel: "June 12",
  },
] satisfies readonly FeedItem[]

const styles = stylex.create({
  root: { maxInlineSize: "42rem" },
  event: {
    borderInlineStart: `1px solid ${tokens["--border"]}`,
    paddingBlockEnd: {
      default: `calc(${tokens["--spacing"]} * 5)`,
      ":last-child": 0,
    },
    paddingInlineStart: `calc(${tokens["--spacing"]} * 5)`,
    position: "relative",
    "::before": {
      content: "''",
      position: "absolute",
      insetBlockStart: "0.35rem",
      insetInlineStart: "-0.25rem",
      inlineSize: "0.4375rem",
      blockSize: "0.4375rem",
      borderRadius: tokens["--radius-full"],
      backgroundColor: tokens["--accent-solid"],
    },
  },
})

export function Feed01({
  title = "Map project timeline",
  items = updates,
}: FeedProps = {}) {
  return (
    <FeedFrame title={title} isEmpty={items.length === 0} xstyle={styles.root}>
      <ol {...stylex.props(feedStyles.list)}>
        {items.map((item) => (
          <li key={item.id} {...stylex.props(styles.event)}>
            <Stack xstyle={feedStyles.tight}>
              <FeedDate item={item} />
              <FeedItemTitle item={item} />
              <Text>{item.summary}</Text>
              <Text xstyle={feedStyles.meta}>{item.author}</Text>
            </Stack>
          </li>
        ))}
      </ol>
    </FeedFrame>
  )
}
