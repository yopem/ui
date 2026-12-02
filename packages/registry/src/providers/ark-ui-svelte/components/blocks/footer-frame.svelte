<script lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import { Container } from "@registry/providers/ark-ui-svelte/components/ui/container/index"
  import { styles } from "./footer-shared"
  import "./footer-shared.css"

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

<footer class={styles.footer}>
  <Container class={clsx(styles.content, xstyle)}>
    {@render showContent(children)}
  </Container>
</footer>
