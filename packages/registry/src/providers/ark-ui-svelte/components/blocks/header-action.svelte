<script lang="ts">
  import { clsx } from "clsx"
  import type { HeaderLink } from "./header-navigation"
  import "./header-navigation.css"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import HeaderNavLink from "./header-nav-link.svelte"
  import { styles } from "./header-navigation"

  let {
    link,
    children,
    class: xstyle,
  }: {
    link?: HeaderLink | null
    children?: Snippet | string
    class?: ClassValue
  } = $props()
</script>

{#if link}<HeaderNavLink
    {link}
    class={clsx(styles.action, xstyle)}
    {children}
  />{/if}
