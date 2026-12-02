<script lang="ts">
  import type { Snippet } from "svelte"
  import { Container } from "@registry/providers/ark-ui-svelte/components/ui/container/index"
  import { styles } from "./pricing-shared"
  import "./pricing-shared.css"

  let {
    heading,
    children,
  }: {
    heading: string
    children: Snippet | string
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<section aria-label={heading} class={styles.section}>
  <Container class={styles.content}>{@render showContent(children)}</Container>
</section>
