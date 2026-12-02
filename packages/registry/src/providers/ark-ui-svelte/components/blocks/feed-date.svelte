<script lang="ts">
  import type { FeedItem } from "./feed-shared"
  import "./feed-shared.css"
  import { feedStyles } from "./feed-shared"

  let { item }: { item: FeedItem } = $props()
</script>

<time datetime={item.dateTime} class={feedStyles.meta}>{item.dateLabel}</time>
