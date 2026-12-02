<script lang="ts">
  import { clsx } from "clsx"
  import type { HeaderLink } from "./header-navigation"
  import "./header-navigation.css"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import { getHeaderDisclosure } from "./header-disclosure"
  import { styles } from "./header-navigation"

  let {
    link,
    children,
    class: xstyle,
  }: {
    link: HeaderLink
    children?: Snippet | string
    class?: ClassValue
  } = $props()

  const disclosure = getHeaderDisclosure()
</script>

<a
  data-block-hover="control"
  href={link.href}
  aria-current={link.current ? "page" : undefined}
  onclick={disclosure.handleLinkClick}
  onkeydown={disclosure.handleKeyDown}
  class={clsx(
    styles.control,
    styles.link,
    link.current && styles.current,
    xstyle,
  )}
>
  {#if typeof children === "function"}{@render children()}{:else}{children ??
      link.label}{/if}
</a>
