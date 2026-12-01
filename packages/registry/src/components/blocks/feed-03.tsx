import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { FeedItem, FeedProps } from "./feed-shared"

import { FeedDate, FeedFrame, FeedItemTitle, feedStyles } from "./feed-shared"

const notices = [
  {
    id: "schedule",
    title: "Friday shift confirmed",
    summary: "Meet at the west entrance at 8 a.m.",
    author: "Volunteer desk",
    dateTime: "2026-06-19",
    dateLabel: "June 19",
  },
  {
    id: "keys",
    title: "Pick up a new key",
    summary: "The key to the tool shed is at reception.",
    author: "Facilities",
    dateTime: "2026-06-18",
    dateLabel: "June 18",
  },
  {
    id: "stock",
    title: "Gloves back in stock",
    summary: "Find all sizes in the supply cabinet.",
    author: "Stores",
    dateTime: "2026-06-17",
    dateLabel: "June 17",
  },
] satisfies readonly FeedItem[]

const styles = stylex.create({
  frame: { padding: 0 },
  layout: {
    alignItems: "baseline",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: `calc(${tokens["--spacing"]} * 2)`,
  },
  row: {
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
    paddingInline: `calc(${tokens["--spacing"]} * 4)`,
    borderBlockEnd: {
      default: `1px solid ${tokens["--border"]}`,
      ":last-child": "none",
    },
  },
  message: { flex: "1 1 14rem", minInlineSize: 0 },
})

export function Feed03({
  title = "Team inbox",
  items = notices,
}: FeedProps = {}) {
  return (
    <FeedFrame title={title} isEmpty={items.length === 0}>
      <ul {...stylex.props(feedStyles.list, feedStyles.surface, styles.frame)}>
        {items.map((item) => (
          <li key={item.id} {...stylex.props(styles.row)}>
            <Flex xstyle={styles.layout}>
              <Stack xstyle={[feedStyles.tight, styles.message]}>
                <Text xstyle={feedStyles.meta}>{item.author}</Text>
                <FeedItemTitle item={item} />
                <Text>{item.summary}</Text>
              </Stack>
              <FeedDate item={item} />
            </Flex>
          </li>
        ))}
      </ul>
    </FeedFrame>
  )
}
