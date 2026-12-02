<script lang="ts">
  import { clsx } from "clsx"
  import type { FeedItem } from "./feed-shared"
  import "./feed-shared.css"
  import type { ClassValue } from "svelte/elements"
  import { styles } from "./feed-shared"

  let {
    item,
    class: xstyle,
  }: {
    item: FeedItem
    class?: ClassValue
  } = $props()
</script>

<h3 class={clsx(styles.title, xstyle)}>
  {#if item.href}<a
      data-block-hover="link"
      href={item.href}
      class={styles.link}
    >
      {item.title}
    </a>{:else}{item.title}{/if}
</h3>
