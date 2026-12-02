<script lang="ts">
  import { clsx } from "clsx"
  import type { BlogPostEntry } from "./blog-post-shared"
  import "./blog-post-shared.css"
  import type { ClassValue } from "svelte/elements"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { styles } from "./blog-post-shared"

  let {
    post,
    class: xstyle,
  }: {
    post: BlogPostEntry
    class?: ClassValue
  } = $props()
</script>

<Flex class={clsx(styles.meta, xstyle)}>
  <span>{post.author}</span><time datetime={post.dateTime}>
    {post.dateLabel}
  </time>
</Flex>
