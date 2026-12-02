<script module lang="ts">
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
    { label: "Overview", href: "#overview", current: true },
    { label: "Projects", href: "#projects" },
    { label: "Pricing", href: "#pricing" },
  ]

  const action = { label: "Get started", href: "#get-started" }

  const styles = {
    surface: "yp-block-header-01-surface",
  }
</script>

<script lang="ts">
  let {
    brand = "Acme Inc.",
    homeHref,
    links: items = links,
    action: primary = action,
  }: HeaderProps = $props()
</script>

<HeaderFrame surfaceClass={styles.surface} class={headerLayouts.bar}>
  <HeaderBrand href={homeHref}>{brand}</HeaderBrand><HeaderMenuButton
  /><HeaderNavigation>
    <HeaderLinks links={items} class={headerLayouts.centered} />
  </HeaderNavigation><HeaderAction link={primary} />
</HeaderFrame>

<style>
  :global(.yp-block-header-01-surface) {
    border-block-end-width: 1px;
    border-block-end-style: solid;
    border-block-end-color: var(--border);
  }
</style>
