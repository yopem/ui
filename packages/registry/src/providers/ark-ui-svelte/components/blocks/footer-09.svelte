<script module lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import type { FooterGroup, FooterIdentity, FooterLink } from "./footer-shared"
  import "./footer-shared.css"
  import FooterBrand from "./footer-brand.svelte"
  import FooterCopyright from "./footer-copyright.svelte"
  import FooterFrame from "./footer-frame.svelte"
  import FooterLinks from "./footer-links.svelte"
  import { footerResources, footerStyles } from "./footer-shared"

  const defaultGroups = [
    {
      title: "Library",
      links: [footerResources.overview, footerResources.components],
    },
    {
      title: "Reference",
      links: [footerResources.stylex, footerResources.accessibility],
    },
  ]

  const defaultUtilityLinks = [
    footerResources.source,
    footerResources.issues,
    footerResources.releases,
  ]

  const styles = {
    layout: "yp-block-footer-09-layout",
    index: "yp-block-footer-09-index",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    groups = defaultGroups,
    utilityLinks = defaultUtilityLinks,
  }: FooterIdentity & {
    groups?: readonly FooterGroup[]
    utilityLinks?: readonly FooterLink[]
  } = $props()
</script>

<FooterFrame>
  <Grid class={styles.layout}>
    <Stack class={styles.index}>
      <h2 class={footerStyles.heading}>Documentation index</h2>
      <Grid class={footerStyles.directory}>
        {#each groups as { title, links } (title)}
          <FooterLinks label={title} {title} {links} />
        {/each}
      </Grid>
    </Stack><Stack class={footerStyles.panel}>
      <Flex><FooterBrand {brand} {homeHref} /></Flex><FooterLinks
        label="Project utilities"
        links={utilityLinks}
      /><FooterCopyright {brand} />
    </Stack>
  </Grid>
</FooterFrame>

<style>
  :global(.yp-block-footer-09-layout) {
    grid-template-columns: minmax(0, 1fr);
    gap: calc(var(--spacing) * 6);
  }

  @container acme-footer (min-width: 40rem) {
    :global(.yp-block-footer-09-layout) {
      grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
    }
  }

  :global(.yp-block-footer-09-index) {
    min-inline-size: 0;
    justify-content: space-between;
    gap: calc(var(--spacing) * 6);
  }
</style>
