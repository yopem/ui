<script lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import { GalleryVerticalEnd as GalleryVerticalEndIcon } from "@lucide/svelte"
  import { styles } from "./header-navigation"
  import "./header-navigation.css"

  let {
    href = "#home",
    children,
    class: xstyle,
  }: {
    href?: string
    children: Snippet | string
    class?: ClassValue
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<a
  data-block-hover="control"
  {href}
  class={clsx(styles.control, styles.link, styles.brand, xstyle)}
>
  <GalleryVerticalEndIcon aria-hidden="true" size={16} />{@render showContent(
    children,
  )}
</a>
