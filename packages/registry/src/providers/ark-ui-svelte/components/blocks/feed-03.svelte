<script module lang="ts">
  import { clsx } from "clsx"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { FeedItem, FeedProps } from "./feed-shared"
  import "./feed-shared.css"
  import FeedDate from "./feed-date.svelte"
  import FeedFrame from "./feed-frame.svelte"
  import FeedItemTitle from "./feed-item-title.svelte"
  import { feedStyles } from "./feed-shared"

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

  const styles = {
    frame: "yp-block-feed-03-frame",
    layout: "yp-block-feed-03-layout",
    row: "yp-block-feed-03-row",
    message: "yp-block-feed-03-message",
  }
</script>

<script lang="ts">
  let { title = "Team inbox", items = notices }: FeedProps = $props()
</script>

<FeedFrame {title} isEmpty={items.length === 0}>
  <ul class={clsx(feedStyles.list, feedStyles.surface, styles.frame)}>
    {#each items as item (item.id)}
      <li class={styles.row}>
        <Flex class={styles.layout}>
          <Stack class={clsx(feedStyles.tight, styles.message)}>
            <Text class={feedStyles.meta}>{item.author}</Text><FeedItemTitle
              {item}
            /><Text>{item.summary}</Text>
          </Stack><FeedDate {item} />
        </Flex>
      </li>
    {/each}
  </ul>
</FeedFrame>

<style>
  :global(.yp-block-feed-03-frame) {
    padding: 0;
  }

  :global(.yp-block-feed-03-layout) {
    align-items: baseline;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: calc(var(--spacing) * 2);
  }

  :global(.yp-block-feed-03-row) {
    padding-block: calc(var(--spacing) * 3);
    padding-inline: calc(var(--spacing) * 4);
    border-block-end: 1px solid var(--border);
  }

  :global(.yp-block-feed-03-row):last-child {
    border-block-end: none;
  }

  :global(.yp-block-feed-03-message) {
    flex: 1 1 14rem;
    min-inline-size: 0;
  }
</style>
