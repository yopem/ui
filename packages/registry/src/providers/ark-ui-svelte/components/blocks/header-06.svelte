<script module lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { HeaderProps } from "./header-navigation"
  import "./header-navigation.css"
  import HeaderAction from "./header-action.svelte"
  import HeaderBrand from "./header-brand.svelte"
  import HeaderFrame from "./header-frame.svelte"
  import HeaderLinks from "./header-links.svelte"
  import HeaderMenuButton from "./header-menu-button.svelte"
  import HeaderNavigation from "./header-navigation.svelte"
  import { headerLayouts } from "./header-navigation"

  const links = [
    { label: "Quickstart", href: "#quickstart", current: true },
    { label: "Guides", href: "#guides" },
    { label: "Examples", href: "#examples" },
    { label: "Changelog", href: "#changelog" },
  ]

  const action = { label: "API reference", href: "#api" }

  const styles = {
    identity: "yp-block-header-06-identity",
    version: "yp-block-header-06-version",
    rail: "yp-block-header-06-rail",
    section: "yp-block-header-06-section",
  }
</script>

<script lang="ts">
  let {
    brand = "Acme Inc.",
    homeHref,
    links: items = links,
    action: primary = action,
    version = "v2.4",
  }: HeaderProps & { version?: string } = $props()
</script>

<HeaderFrame class={headerLayouts.band}>
  <Flex class={styles.identity}>
    <HeaderBrand href={homeHref}>{brand}</HeaderBrand>{#if version}<Text
        class={styles.version}
      >
        {version}
      </Text>{/if}
  </Flex><HeaderAction
    link={primary}
    class={headerLayouts.end}
  /><HeaderMenuButton /><HeaderNavigation class={styles.rail}>
    <HeaderLinks links={items} linkClass={styles.section} />
  </HeaderNavigation>
</HeaderFrame>

<style>
  :global(.yp-block-header-06-identity) {
    grid-area: brand;
    align-items: center;
    flex-wrap: wrap;
  }

  :global(.yp-block-header-06-version) {
    background-color: var(--secondary);
    color: var(--secondary-foreground);
    border-radius: var(--radius-sm);
    font-family: var(--font-mono, "Geist Mono", monospace);
    font-size: 0.75rem;
    padding-inline: calc(var(--spacing) * 1.5);
    overflow-wrap: anywhere;
  }

  :global(.yp-block-header-06-rail) {
    border-block-end-width: 1px;
    border-block-end-style: solid;
    border-block-end-color: var(--border);
    padding-block-end: var(--spacing);
  }

  :global(.yp-block-header-06-section) {
    border-radius: var(--radius-sm);
    font-family: var(--font-mono, "Geist Mono", monospace);
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-06-section) {
      border-radius: 0;
    }
  }
</style>
