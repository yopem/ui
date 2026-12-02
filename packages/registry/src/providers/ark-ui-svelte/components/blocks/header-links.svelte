<script lang="ts">
  import { clsx } from "clsx"
  import type { HeaderLink } from "./header-navigation"
  import "./header-navigation.css"
  import type { ClassValue } from "svelte/elements"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import HeaderNavLink from "./header-nav-link.svelte"
  import { styles } from "./header-navigation"

  let {
    links,
    class: xstyle,
    linkClass,
  }: {
    links: readonly HeaderLink[]
    class?: ClassValue
    linkClass?: ClassValue
  } = $props()
</script>

<Flex class={clsx(styles.links, xstyle)}>
  {#each links as link (link.href)}
    <HeaderNavLink {link} class={linkClass} />
  {/each}
</Flex>
