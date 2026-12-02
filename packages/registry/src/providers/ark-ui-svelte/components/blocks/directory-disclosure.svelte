<script lang="ts">
  import { clsx } from "clsx"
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

<details>
  <summary
    data-block-hover="control"
    class={clsx(styles.action, styles.summary)}
  >
    {name}
  </summary><Stack class={clsx(directoryStyles.tight, styles.detailsBody)}>
    {@render showContent(children)}
  </Stack>
</details>
