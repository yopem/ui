<script module lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import type { HeaderLink, HeaderProps } from "./header-navigation"
  import "./header-navigation.css"
  import HeaderAction from "./header-action.svelte"
  import HeaderBrand from "./header-brand.svelte"
  import HeaderFrame from "./header-frame.svelte"
  import HeaderLinks from "./header-links.svelte"
  import HeaderMenuButton from "./header-menu-button.svelte"
  import HeaderNavigation from "./header-navigation.svelte"
  import HeaderNavLink from "./header-nav-link.svelte"

  const links = [
    { label: "Residents", href: "#residents" },
    { label: "Business", href: "#business" },
    { label: "Council", href: "#council" },
    { label: "Visit", href: "#visit" },
  ]

  const utilities = [
    { label: "Accessibility", href: "#accessibility" },
    { label: "Contact", href: "#contact" },
  ]

  const action = { label: "Pay a bill", href: "#payments" }

  const styles = {
    layout: "yp-block-header-08-layout",
    utility: "yp-block-header-08-utility",
    utilityLinks: "yp-block-header-08-utility-links",
    utilityLink: "yp-block-header-08-utility-link",
  }
</script>

<script lang="ts">
  let {
    brand = "Acme Inc.",
    homeHref,
    links: items = links,
    action: primary = action,
    utilityLinks = utilities,
  }: HeaderProps & { utilityLinks?: readonly HeaderLink[] } = $props()
</script>

<HeaderFrame class={styles.layout}>
  {#if utilityLinks.length > 0}<nav
      aria-label="City services"
      class={styles.utility}
    >
      <Flex class={styles.utilityLinks}>
        {#each utilityLinks as link (link.href)}
          <HeaderNavLink {link} class={styles.utilityLink} />
        {/each}
      </Flex>
    </nav>{/if}<HeaderBrand href={homeHref}>
    {brand}
  </HeaderBrand><HeaderMenuButton /><HeaderNavigation>
    <HeaderLinks links={items} />
  </HeaderNavigation><HeaderAction link={primary} />
</HeaderFrame>

<style>
  :global(.yp-block-header-08-layout) {
    grid-template-areas: "utility utility" "brand toggle" "nav nav" "action action";
    grid-template-columns: minmax(0, 1fr) auto;
    padding-block-start: 0;
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-08-layout) {
      grid-template-areas: "utility utility utility" "brand nav action";
      grid-template-columns: auto minmax(0, 1fr) auto;
    }
  }

  :global(.yp-block-header-08-utility) {
    grid-area: utility;
    border-block-end-width: 1px;
    border-block-end-style: solid;
    border-block-end-color: var(--border);
    background-color: var(--muted);
    padding-inline: var(--spacing);
  }

  :global(.yp-block-header-08-utility-links) {
    justify-content: end;
    flex-wrap: wrap;
  }

  :global(.yp-block-header-08-utility-link) {
    color: var(--muted-foreground);
    font-size: 0.8125rem;
  }
</style>
