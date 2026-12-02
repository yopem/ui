<script lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { feedStyles, styles } from "./feed-shared"
  import "./feed-shared.css"

  let {
    title,
    isEmpty,
    children,
    class: xstyle,
  }: {
    title: string
    isEmpty: boolean
    children: Snippet | string
    class?: ClassValue
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<section class={clsx(styles.root, xstyle)}>
  <Stack>
    <Heading>{title}</Heading>{#if isEmpty}<Text class={feedStyles.meta}>
        No updates.
      </Text>{:else}{@render showContent(children)}{/if}
  </Stack>
</section>
