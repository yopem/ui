<script lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import { getHeaderDisclosure } from "./header-disclosure"
  import { styles } from "./header-navigation"
  import "./header-navigation.css"

  let {
    children,
    class: xstyle,
  }: {
    children: Snippet | string
    class?: ClassValue
  } = $props()

  const disclosure = getHeaderDisclosure()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<nav
  id={disclosure.id}
  aria-label="Primary"
  class={clsx(styles.nav, disclosure.open && styles.navOpen, xstyle)}
>
  {@render showContent(children)}
</nav>
