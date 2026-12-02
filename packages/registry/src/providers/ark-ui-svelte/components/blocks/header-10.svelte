<script module lang="ts">
  import { clsx } from "clsx"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { HeaderLink, HeaderProps } from "./header-navigation"
  import "./header-navigation.css"
  import HeaderAction from "./header-action.svelte"
  import HeaderBrand from "./header-brand.svelte"
  import HeaderFrame from "./header-frame.svelte"
  import HeaderLinks from "./header-links.svelte"
  import HeaderMenuButton from "./header-menu-button.svelte"
  import HeaderNavigation from "./header-navigation.svelte"
  import { headerLayouts } from "./header-navigation"

  const links = [
    { label: "Boards", href: "#boards", current: true },
    { label: "Inbox", href: "#inbox" },
    { label: "Team", href: "#team" },
  ]

  const resources = [
    { label: "Handbook", href: "#handbook" },
    { label: "Keyboard shortcuts", href: "#keyboard-shortcuts" },
  ]

  const action = { label: "Workspace settings", href: "#settings" }

  const styles = {
    directory: "yp-block-header-10-directory",
    section: "yp-block-header-10-section",
    secondary: "yp-block-header-10-secondary",
    label: "yp-block-header-10-label",
    settings: "yp-block-header-10-settings",
  }
</script>

<script lang="ts">
  let {
    brand = "Acme Inc.",
    homeHref,
    links: items = links,
    action: primary = action,
    resourceLinks = resources,
  }: HeaderProps & { resourceLinks?: readonly HeaderLink[] } = $props()
</script>

<HeaderFrame class={headerLayouts.band}>
  <HeaderBrand href={homeHref}>{brand}</HeaderBrand><HeaderAction
    link={primary}
    class={clsx(headerLayouts.end, styles.settings)}
  /><HeaderMenuButton /><HeaderNavigation>
    <Grid class={styles.directory}>
      <Grid class={styles.section}>
        <Text class={styles.label}>Workspace</Text><HeaderLinks links={items} />
      </Grid>{#if resourceLinks.length > 0}<Grid
          class={clsx(styles.section, styles.secondary)}
        >
          <Text class={styles.label}>Resources</Text><HeaderLinks
            links={resourceLinks}
          />
        </Grid>{/if}
    </Grid>
  </HeaderNavigation>
</HeaderFrame>

<style>
  :global(.yp-block-header-10-directory) {
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background-color: var(--muted);
    padding: calc(var(--spacing) * 3);
    grid-template-columns: minmax(0, 1fr);
    gap: calc(var(--spacing) * 3);
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-10-directory) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  :global(.yp-block-header-10-section) {
    align-content: start;
  }

  :global(.yp-block-header-10-secondary) {
    border-block-start-width: 1px;
    border-block-start-style: solid;
    border-block-start-color: var(--border);
    border-inline-start-width: 0;
    border-inline-start-style: solid;
    border-inline-start-color: var(--border);
    padding-block-start: calc(var(--spacing) * 3);
    padding-inline-start: 0;
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-10-secondary) {
      border-block-start-width: 0;
      border-inline-start-width: 1px;
      padding-block-start: 0;
      padding-inline-start: calc(var(--spacing) * 3);
    }
  }

  :global(.yp-block-header-10-label) {
    color: var(--muted-foreground);
    font-size: 0.8125rem;
    font-weight: 550;
    padding-inline: calc(var(--spacing) * 2);
  }

  :global(.yp-block-header-10-settings) {
    background-color: var(--secondary);
    color: var(--secondary-foreground);
  }

  :global(.yp-block-header-10-settings):hover {
    background-color: var(--accent);
  }
</style>
