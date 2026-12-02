<script lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import { styles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  let {
    href,
    children,
  }: {
    href: string
    children: Snippet | string
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<a data-block-hover="link" {href} class={clsx(styles.action, styles.link)}>
  {@render showContent(children)}
</a>
