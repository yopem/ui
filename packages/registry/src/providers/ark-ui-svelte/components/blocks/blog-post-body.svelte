<script lang="ts">
  import type { Snippet } from "svelte"
  import { Prose } from "@registry/providers/ark-ui-svelte/components/ui/prose/index"
  import { styles } from "./blog-post-shared"
  import "./blog-post-shared.css"

  let { children }: { children: Snippet | string } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

{#if children == null}{:else}<Prose
    data-block-hover="prose"
    class={styles.body}
  >
    {@render showContent(children)}
  </Prose>{/if}
