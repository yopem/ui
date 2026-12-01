import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FeedItem, FeedProps } from "./feed-shared"

import { FeedDate, FeedFrame, FeedItemTitle, feedStyles } from "./feed-shared"

const bulletins = [
  {
    id: "seeds",
    title: "Seed exchange",
    summary: "Bring labeled seed packets to the greenhouse this Saturday.",
    author: "Garden club",
    dateTime: "2026-06-20",
    dateLabel: "June 20",
  },
  {
    id: "repair",
    title: "Repair table",
    summary: "Bring a small appliance or learn how to mend a torn seam.",
    author: "Repair guild",
    dateTime: "2026-06-20",
    dateLabel: "June 20",
  },
  {
    id: "birds",
    title: "Bird count",
    summary: "Meet by the pond. Binoculars are available to borrow.",
    author: "Park stewards",
    dateTime: "2026-06-21",
    dateLabel: "June 21",
  },
] satisfies readonly FeedItem[]

const styles = stylex.create({
  board: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 4)`,
  },
  bulletin: {
    blockSize: "100%",
    boxSizing: "border-box",
    justifyContent: "space-between",
    backgroundColor: tokens["--muted"],
  },
  date: {
    borderBlockStart: `1px solid ${tokens["--border"]}`,
    paddingBlockStart: `calc(${tokens["--spacing"]} * 2)`,
  },
})

export function Feed04({
  title = "Neighborhood bulletin",
  items = bulletins,
}: FeedProps = {}) {
  return (
    <FeedFrame title={title} isEmpty={items.length === 0}>
      <ul {...stylex.props(feedStyles.list, styles.board)}>
        {items.map((item) => (
          <li key={item.id}>
            <Stack xstyle={[feedStyles.surface, styles.bulletin]}>
              <Stack xstyle={feedStyles.tight}>
                <Text xstyle={feedStyles.meta}>{item.author}</Text>
                <FeedItemTitle item={item} />
                <Text>{item.summary}</Text>
              </Stack>
              <Text xstyle={styles.date}>
                <FeedDate item={item} />
              </Text>
            </Stack>
          </li>
        ))}
      </ul>
    </FeedFrame>
  )
}
