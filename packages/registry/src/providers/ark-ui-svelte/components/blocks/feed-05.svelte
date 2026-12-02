<script module lang="ts">
  import { clsx } from "clsx"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Avatar, AvatarFallback } from "@registry/providers/ark-ui-svelte/components/ui/avatar/index"
  import type { FeedItem, FeedProps } from "./feed-shared"
  import "./feed-shared.css"
  import FeedDate from "./feed-date.svelte"
  import FeedFrame from "./feed-frame.svelte"
  import FeedItemTitle from "./feed-item-title.svelte"
  import { feedStyles } from "./feed-shared"

  const messages = [
    {
      id: "shelf",
      title: "A shelf for field guides",
      summary:
        "Could we keep the bird and plant guides next to the front door?",
      author: "Sam Reed",
      dateTime: "2026-06-18",
      dateLabel: "June 18",
    },
    {
      id: "space",
      title: "Space by the sign-in book",
      summary:
        "The low shelf is empty. Visitors can reach it from either side.",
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

  const styles = {
    root: "yp-block-feed-05-root",
    messages: "yp-block-feed-05-messages",
    message: "yp-block-feed-05-message",
    bubble: "yp-block-feed-05-bubble",
    meta: "yp-block-feed-05-meta",
    author: "yp-block-feed-05-author",
  }
</script>

<script lang="ts">
  let { title = "Workshop discussion", items = messages }: FeedProps = $props()
</script>

<FeedFrame {title} isEmpty={items.length === 0} class={styles.root}>
  <ul class={clsx(feedStyles.list, styles.messages)}>
    {#each items as item (item.id)}
      <li>
        <Flex class={styles.message}>
          <Avatar aria-hidden="true">
            <AvatarFallback>
              {initials.segment(item.author.trim()).containing(0)?.segment}
            </AvatarFallback>
          </Avatar><Stack
            class={clsx(feedStyles.surface, feedStyles.tight, styles.bubble)}
          >
            <Flex class={styles.meta}>
              <Text class={styles.author}>{item.author}</Text><FeedDate
                {item}
              />
            </Flex><FeedItemTitle {item} /><Text>{item.summary}</Text>
          </Stack>
        </Flex>
      </li>
    {/each}
  </ul>
</FeedFrame>

<style>
  :global(.yp-block-feed-05-root) {
    max-inline-size: 44rem;
  }

  :global(.yp-block-feed-05-messages) {
    display: grid;
    gap: calc(var(--spacing) * 3);
  }

  :global(.yp-block-feed-05-message) {
    align-items: start;
    gap: calc(var(--spacing) * 3);
  }

  :global(.yp-block-feed-05-bubble) {
    flex: 1;
    min-inline-size: 0;
  }

  :global(.yp-block-feed-05-meta) {
    flex-wrap: wrap;
    gap: calc(var(--spacing) * 2);
    align-items: baseline;
    justify-content: space-between;
  }

  :global(.yp-block-feed-05-author) {
    font-weight: 600;
    font-size: 0.875rem;
  }
</style>
