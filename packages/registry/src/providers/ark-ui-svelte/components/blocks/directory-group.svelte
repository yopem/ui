<script lang="ts">
  import type { Snippet } from "svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { directoryStyles, styles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  let {
    name,
    children,
  }: {
    name: string
    children: Snippet | string
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<Stack class={directoryStyles.tight}>
  <h3 class={styles.groupTitle}>{name}</h3>
  {@render showContent(children)}
</Stack>
