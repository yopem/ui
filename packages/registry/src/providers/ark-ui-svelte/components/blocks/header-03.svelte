<script module lang="ts">
  import { clsx } from "clsx"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Radio as RadioIcon } from "@lucide/svelte"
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
    { label: "Platform", href: "#platform" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#pricing" },
  ]

  const action = { label: "View dashboard", href: "#dashboard" }

  const styles = {
    layout: "yp-block-header-03-layout",
    notice: "yp-block-header-03-notice",
    signal: "yp-block-header-03-signal",
  }
</script>

<script lang="ts">
  let {
    brand = "Acme Inc.",
    homeHref,
    links: items = links,
    action: primary = action,
    notice = "All systems operational",
  }: HeaderProps & { notice?: string } = $props()
</script>

<HeaderFrame class={clsx(headerLayouts.bar, styles.layout)}>
  <Text class={styles.notice}>
    <RadioIcon aria-hidden="true" size={14} class={styles.signal} />{notice}
  </Text><HeaderBrand href={homeHref}>{brand}</HeaderBrand><HeaderMenuButton
  /><HeaderNavigation>
    <HeaderLinks links={items} class={headerLayouts.centered} />
  </HeaderNavigation><HeaderAction link={primary} />
</HeaderFrame>

<style>
  :global(.yp-block-header-03-layout) {
    grid-template-areas: "notice notice" "brand toggle" "nav nav" "action action";
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-03-layout) {
      grid-template-areas: "notice notice notice" "brand nav action";
    }
  }

  :global(.yp-block-header-03-notice) {
    grid-area: notice;
    align-items: center;
    justify-content: center;
    display: flex;
    gap: var(--spacing);
    padding: calc(var(--spacing) * 2);
    border-radius: var(--radius-sm);
    background-color: var(--muted);
    color: var(--muted-foreground);
    font-size: 0.8125rem;
    text-align: center;
  }

  :global(.yp-block-header-03-signal) {
    color: var(--success-foreground);
    flex-shrink: 0;
  }
</style>
