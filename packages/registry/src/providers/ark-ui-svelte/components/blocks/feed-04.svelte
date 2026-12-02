<script module lang="ts">
  import { clsx } from "clsx"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { FeedItem, FeedProps } from "./feed-shared"
  import "./feed-shared.css"
  import FeedDate from "./feed-date.svelte"
  import FeedFrame from "./feed-frame.svelte"
  import FeedItemTitle from "./feed-item-title.svelte"
  import { feedStyles } from "./feed-shared"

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

  const styles = {
    board: "yp-block-feed-04-board",
    bulletin: "yp-block-feed-04-bulletin",
    date: "yp-block-feed-04-date",
  }
</script>

<script lang="ts">
  let { title = "Neighborhood bulletin", items = bulletins }: FeedProps =
    $props()
</script>

<FeedFrame {title} isEmpty={items.length === 0}>
  <ul class={clsx(feedStyles.list, styles.board)}>
    {#each items as item (item.id)}
      <li>
        <Stack class={clsx(feedStyles.surface, styles.bulletin)}>
          <Stack class={feedStyles.tight}>
            <Text class={feedStyles.meta}>{item.author}</Text><FeedItemTitle
              {item}
            /><Text>{item.summary}</Text>
          </Stack><Text class={styles.date}><FeedDate {item} /></Text>
        </Stack>
      </li>
    {/each}
  </ul>
</FeedFrame>

<style>
  :global(.yp-block-feed-04-board) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: calc(var(--spacing) * 4);
  }

  :global(.yp-block-feed-04-bulletin) {
    block-size: 100%;
    box-sizing: border-box;
    justify-content: space-between;
    background-color: var(--muted);
  }

  :global(.yp-block-feed-04-date) {
    border-block-start: 1px solid var(--border);
    padding-block-start: calc(var(--spacing) * 2);
  }
</style>
