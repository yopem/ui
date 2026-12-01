import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FeedItem, FeedProps } from "./feed-shared"

import { FeedDate, FeedFrame, FeedItemTitle, feedStyles } from "./feed-shared"

const stories = [
  {
    id: "river",
    title: "A new path along the river",
    summary:
      "Follow the new path from the footbridge to the ferry. Benches mark the two best places to stop.",
    author: "Nadia Moss",
    dateTime: "2026-06-19",
    dateLabel: "June 19",
  },
  {
    id: "station",
    title: "Visit the old signal box",
    summary: "Volunteers open the signal box on Saturday mornings.",
    author: "Ivo Bell",
    dateTime: "2026-06-17",
    dateLabel: "June 17",
  },
  {
    id: "ferry",
    title: "Summer ferry times",
    summary: "An extra boat leaves the east landing at 7 p.m.",
    author: "Nadia Moss",
    dateTime: "2026-06-15",
    dateLabel: "June 15",
  },
] satisfies readonly FeedItem[]

const styles = stylex.create({
  root: { maxInlineSize: "54rem" },
  stories: { display: "grid", gap: `calc(${tokens["--spacing"]} * 3)` },
  story: {
    padding: `calc(${tokens["--spacing"]} * 4)`,
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
  },
  lead: {
    backgroundColor: tokens["--muted"],
    borderBlockEndWidth: 0,
    padding: `calc(${tokens["--spacing"]} * 6)`,
  },
  leadTitle: { fontSize: "clamp(1.5rem, 5vw, 2.25rem)", lineHeight: 1.15 },
  summary: { maxInlineSize: "58ch" },
})

export function Feed02({
  title = "The waterfront digest",
  items = stories,
}: FeedProps = {}) {
  return (
    <FeedFrame title={title} isEmpty={items.length === 0} xstyle={styles.root}>
      <ul {...stylex.props(feedStyles.list, styles.stories)}>
        {items.map((item, index) => (
          <li
            key={item.id}
            {...stylex.props(
              styles.story,
              index === 0 && feedStyles.surface,
              index === 0 && styles.lead,
            )}
          >
            <Stack xstyle={feedStyles.tight}>
              <FeedDate item={item} />
              <FeedItemTitle
                item={item}
                xstyle={index === 0 ? styles.leadTitle : undefined}
              />
              <Text xstyle={styles.summary}>{item.summary}</Text>
              <Text xstyle={feedStyles.meta}>{item.author}</Text>
            </Stack>
          </li>
        ))}
      </ul>
    </FeedFrame>
  )
}
