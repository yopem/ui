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

  const styles = {
    root: "yp-block-feed-02-root",
    stories: "yp-block-feed-02-stories",
    story: "yp-block-feed-02-story",
    lead: "yp-block-feed-02-lead",
    leadTitle: "yp-block-feed-02-lead-title",
    summary: "yp-block-feed-02-summary",
  }
</script>

<script lang="ts">
  let { title = "The waterfront digest", items = stories }: FeedProps = $props()
</script>

<FeedFrame {title} isEmpty={items.length === 0} class={styles.root}>
  <ul class={clsx(feedStyles.list, styles.stories)}>
    {#each items as item, index (item.id)}
      <li
        class={clsx(
          styles.story,
          index === 0 && feedStyles.surface,
          index === 0 && styles.lead,
        )}
      >
        <Stack class={feedStyles.tight}>
          <FeedDate {item} /><FeedItemTitle
            {item}
            class={index === 0 ? styles.leadTitle : undefined}
          /><Text class={styles.summary}>{item.summary}</Text><Text
            class={feedStyles.meta}
          >
            {item.author}
          </Text>
        </Stack>
      </li>
    {/each}
  </ul>
</FeedFrame>

<style>
  :global(.yp-block-feed-02-root) {
    max-inline-size: 54rem;
  }

  :global(.yp-block-feed-02-stories) {
    display: grid;
    gap: calc(var(--spacing) * 3);
  }

  :global(.yp-block-feed-02-story) {
    padding: calc(var(--spacing) * 4);
    border-block-end: 1px solid var(--border);
  }

  :global(.yp-block-feed-02-lead) {
    background-color: var(--muted);
    border-block-end-width: 0;
    padding: calc(var(--spacing) * 6);
  }

  :global(.yp-block-feed-02-lead-title) {
    font-size: clamp(1.5rem, 5vw, 2.25rem);
    line-height: 1.15;
  }

  :global(.yp-block-feed-02-summary) {
    max-inline-size: 58ch;
  }
</style>
