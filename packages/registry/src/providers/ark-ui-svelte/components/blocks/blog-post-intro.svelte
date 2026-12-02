<script lang="ts">
  import { clsx } from "clsx"
  import type { BlogPostEntry } from "./blog-post-shared"
  import "./blog-post-shared.css"
  import type { ClassValue } from "svelte/elements"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { styles } from "./blog-post-shared"

  let {
    post,
    class: xstyle,
  }: {
    post: BlogPostEntry
    class?: ClassValue
  } = $props()
</script>

<Stack class={clsx(styles.intro, xstyle)}>
  <Heading class={styles.title}>{post.title}</Heading><Text
    class={styles.description}
  >
    {post.description}
  </Text>
</Stack>
