<script lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import { styles } from "./blog-post-shared"
  import "./blog-post-shared.css"

  let {
    children,
    class: xstyle,
  }: {
    children: Snippet | string
    class?: ClassValue
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<article class={clsx(styles.article, xstyle)}>
  {@render showContent(children)}
</article>
