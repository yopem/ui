<script module lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { ArrowUpRight as ArrowUpRightIcon } from "@lucide/svelte"
  import type { HeaderLink, HeaderProps } from "./header-navigation"
  import "./header-navigation.css"
  import HeaderAction from "./header-action.svelte"
  import HeaderBrand from "./header-brand.svelte"
  import HeaderFrame from "./header-frame.svelte"
  import HeaderMenuButton from "./header-menu-button.svelte"
  import HeaderNavigation from "./header-navigation.svelte"
  import HeaderNavLink from "./header-nav-link.svelte"
  import { headerLayouts } from "./header-navigation"

  type FeatureLink = HeaderLink & { description?: string }

  const links: readonly FeatureLink[] = [
    {
      label: "Collections",
      href: "#collections",
      description: "Browse the design archive",
    },
    {
      label: "Materials",
      href: "#materials",
      description: "Find finishes and samples",
    },
    {
      label: "Studio visits",
      href: "#studio-visits",
      description: "Plan a visit to the workshop",
    },
  ]

  const action = { label: "Contact the studio", href: "#contact" }

  const styles = {
    tiles: "yp-block-header-04-tiles",
    tile: "yp-block-header-04-tile",
    copy: "yp-block-header-04-copy",
    description: "yp-block-header-04-description",
    arrow: "yp-block-header-04-arrow",
  }
</script>

<script lang="ts">
  let {
    brand = "Acme Inc.",
    homeHref,
    links: items = links,
    action: primary = action,
  }: Omit<HeaderProps, "links"> & { links?: readonly FeatureLink[] } = $props()
</script>

<HeaderFrame class={headerLayouts.band}>
  <HeaderBrand href={homeHref}>{brand}</HeaderBrand><HeaderAction
    link={primary}
    class={headerLayouts.end}
  /><HeaderMenuButton /><HeaderNavigation>
    <Grid class={styles.tiles}>
      {#each items as link (link.href)}
        <HeaderNavLink {link} class={styles.tile}>
          <Flex class={styles.copy}>
            {link.label}{#if link.description}<Text class={styles.description}>
                {link.description}
              </Text>{/if}
          </Flex><ArrowUpRightIcon
            aria-hidden="true"
            size={16}
            class={styles.arrow}
          />
        </HeaderNavLink>
      {/each}
    </Grid>
  </HeaderNavigation>
</HeaderFrame>

<style>
  :global(.yp-block-header-04-tiles) {
    grid-template-columns: minmax(0, 1fr);
    gap: calc(var(--spacing) * 2);
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-04-tiles) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  :global(.yp-block-header-04-tile) {
    align-items: start;
    justify-content: space-between;
    border: 1px solid var(--card-border);
    border-radius: var(--radius);
    background-color: var(--card);
    padding: calc(var(--spacing) * 3);
  }

  :global(.yp-block-header-04-tile):hover {
    background-color: var(--accent);
  }

  :global(.yp-block-header-04-copy) {
    flex-direction: column;
    gap: var(--spacing);
  }

  :global(.yp-block-header-04-description) {
    font-size: 0.8125rem;
    color: var(--muted-foreground);
  }

  :global(.yp-block-header-04-arrow) {
    flex-shrink: 0;
  }
</style>
