<script module lang="ts">
  import { clsx } from "clsx"
  import { ShoppingBag as ShoppingBagIcon } from "@lucide/svelte"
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
    { label: "New arrivals", href: "#new", current: true },
    { label: "Clothing", href: "#clothing" },
    { label: "Footwear", href: "#footwear" },
    { label: "Accessories", href: "#accessories" },
  ]

  const action = { label: "Bag", href: "#bag" }

  const styles = {
    brand: "yp-block-header-05-brand",
    categories: "yp-block-header-05-categories",
    category: "yp-block-header-05-category",
    bag: "yp-block-header-05-bag",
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

<HeaderFrame class={headerLayouts.band}>
  <HeaderBrand href={homeHref} class={styles.brand}>
    {brand}
  </HeaderBrand>{#if primary}<HeaderAction
      link={primary}
      class={clsx(headerLayouts.end, styles.bag)}
    >
      <ShoppingBagIcon aria-hidden="true" size={16} />{primary.label}
    </HeaderAction>{/if}<HeaderMenuButton /><HeaderNavigation
    class={styles.categories}
  >
    <HeaderLinks
      links={items}
      linkClass={styles.category}
      class={headerLayouts.centered}
    />
  </HeaderNavigation>
</HeaderFrame>

<style>
  :global(.yp-block-header-05-brand) {
    font-size: 1.375rem;
    font-weight: 750;
  }

  :global(.yp-block-header-05-categories) {
    border-radius: var(--radius);
    background-color: var(--muted);
    padding: var(--spacing);
  }

  :global(.yp-block-header-05-category) {
    border-radius: var(--radius-full, 9999px);
    padding-inline: calc(var(--spacing) * 4);
  }

  :global(.yp-block-header-05-bag) {
    gap: calc(var(--spacing) * 2);
    background-color: var(--secondary);
    color: var(--secondary-foreground);
  }

  :global(.yp-block-header-05-bag):hover {
    background-color: var(--accent);
  }
</style>
