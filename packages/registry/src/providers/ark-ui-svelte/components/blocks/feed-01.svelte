<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { FeedItem, FeedProps } from "./feed-shared"
  import "./feed-shared.css"
  import FeedDate from "./feed-date.svelte"
  import FeedFrame from "./feed-frame.svelte"
  import FeedItemTitle from "./feed-item-title.svelte"
  import { feedStyles } from "./feed-shared"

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

  const styles = {
    root: "yp-block-feed-01-root",
    event: "yp-block-feed-01-event",
  }
</script>

<script lang="ts">
  let { title = "Map project timeline", items = updates }: FeedProps = $props()
</script>

<FeedFrame {title} isEmpty={items.length === 0} class={styles.root}>
  <ol class={feedStyles.list}>
    {#each items as item (item.id)}
      <li class={styles.event}>
        <Stack class={feedStyles.tight}>
          <FeedDate {item} /><FeedItemTitle {item} /><Text>
            {item.summary}
          </Text><Text class={feedStyles.meta}>{item.author}</Text>
        </Stack>
      </li>
    {/each}
  </ol>
</FeedFrame>

<style>
  :global(.yp-block-feed-01-root) {
    max-inline-size: 42rem;
  }

  :global(.yp-block-feed-01-event) {
    border-inline-start: 1px solid var(--border);
    padding-block-end: calc(var(--spacing) * 5);
    padding-inline-start: calc(var(--spacing) * 5);
    position: relative;
  }

  :global(.yp-block-feed-01-event):last-child {
    padding-block-end: 0;
  }

  :global(.yp-block-feed-01-event)::before {
    content: "";
  }

  :global(.yp-block-feed-01-event)::before {
    position: absolute;
  }

  :global(.yp-block-feed-01-event)::before {
    inset-block-start: 0.35rem;
  }

  :global(.yp-block-feed-01-event)::before {
    inset-inline-start: -0.25rem;
  }

  :global(.yp-block-feed-01-event)::before {
    inline-size: 0.4375rem;
  }

  :global(.yp-block-feed-01-event)::before {
    block-size: 0.4375rem;
  }

  :global(.yp-block-feed-01-event)::before {
    border-radius: var(--radius-full, 9999px);
  }

  :global(.yp-block-feed-01-event)::before {
    background-color: var(--accent-solid);
  }
</style>
