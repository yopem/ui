<script module lang="ts">
  import type { HeaderProps } from "./header-navigation"
  import "./header-navigation.css"
  import HeaderAction from "./header-action.svelte"
  import HeaderBrand from "./header-brand.svelte"
  import HeaderFrame from "./header-frame.svelte"
  import HeaderLinks from "./header-links.svelte"
  import HeaderMenuButton from "./header-menu-button.svelte"
  import HeaderNavigation from "./header-navigation.svelte"

  const links = [
    { label: "Latest issue", href: "#latest", current: true },
    { label: "Essays", href: "#essays" },
    { label: "Dispatches", href: "#dispatches" },
    { label: "Archive", href: "#archive" },
  ]

  const action = { label: "Subscribe", href: "#subscribe" }

  const styles = {
    masthead: "yp-block-header-02-masthead",
    brand: "yp-block-header-02-brand",
    links: "yp-block-header-02-links",
    subscribe: "yp-block-header-02-subscribe",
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

<HeaderFrame class={styles.masthead}>
  <HeaderBrand href={homeHref} class={styles.brand}>
    {brand}
  </HeaderBrand><HeaderAction
    link={primary}
    class={styles.subscribe}
  /><HeaderMenuButton /><HeaderNavigation>
    <HeaderLinks links={items} class={styles.links} />
  </HeaderNavigation>
</HeaderFrame>

<style>
  :global(.yp-block-header-02-masthead) {
    max-inline-size: 66rem;
    grid-template-areas: "brand brand" "action toggle" "nav nav";
    grid-template-columns: minmax(0, 1fr) auto;
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-02-masthead) {
      grid-template-areas: "brand brand brand" "action nav nav";
      grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr);
    }
  }

  :global(.yp-block-header-02-brand) {
    justify-self: stretch;
    justify-content: center;
    text-align: center;
    border-block-end-width: 1px;
    border-block-end-style: solid;
    border-block-end-color: var(--border);
    border-radius: 0;
    font-size: clamp(1.75rem, 6cqi, 3.25rem);
    font-weight: 750;
    letter-spacing: -0.065em;
    padding-block: calc(var(--spacing) * 4);
  }

  :global(.yp-block-header-02-links) {
    justify-content: start;
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-02-links) {
      justify-content: end;
    }
  }

  :global(.yp-block-header-02-subscribe) {
    background-color: var(--secondary);
    color: var(--secondary-foreground);
  }

  :global(.yp-block-header-02-subscribe):hover {
    background-color: var(--accent);
  }
</style>
