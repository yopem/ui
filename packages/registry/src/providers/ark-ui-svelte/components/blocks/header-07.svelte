<script module lang="ts">
  import { clsx } from "clsx"
  import { MoveUpRight as MoveUpRightIcon } from "@lucide/svelte"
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
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" },
    { label: "About", href: "#about" },
  ]

  const action = { label: "Book a call", href: "#book" }

  const styles = {
    surface: "yp-block-header-07-surface",
    capsule: "yp-block-header-07-capsule",
    pill: "yp-block-header-07-pill",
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

<HeaderFrame
  surfaceClass={styles.surface}
  class={clsx(headerLayouts.bar, styles.capsule)}
>
  <HeaderBrand href={homeHref} class={styles.pill}>
    {brand}
  </HeaderBrand><HeaderMenuButton /><HeaderNavigation>
    <HeaderLinks
      links={items}
      linkClass={styles.pill}
      class={headerLayouts.centered}
    />
  </HeaderNavigation>{#if primary}<HeaderAction
      link={primary}
      class={styles.pill}
    >
      {primary.label}<MoveUpRightIcon aria-hidden="true" size={14} />
    </HeaderAction>{/if}
</HeaderFrame>

<style>
  :global(.yp-block-header-07-surface) {
    padding-block: calc(var(--spacing) * 3);
  }

  :global(.yp-block-header-07-capsule) {
    max-inline-size: 54rem;
    margin-inline: var(--spacing);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background-color: var(--card);
    color: var(--card-foreground);
    box-shadow: var(--shadow-sm, 0 1px 2px rgb(0 0 0 / 0.1));
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-07-capsule) {
      margin-inline: auto;
      border-radius: var(--radius-full, 9999px);
    }
  }

  :global(.yp-block-header-07-pill) {
    border-radius: var(--radius-full, 9999px);
  }
</style>
