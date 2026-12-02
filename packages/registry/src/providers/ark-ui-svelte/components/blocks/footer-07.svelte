<script module lang="ts">
  import { footerResources } from "./footer-shared"
  import "./footer-shared.css"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import type { FooterIdentity, FooterLink } from "./footer-shared"
  import FooterBrand from "./footer-brand.svelte"
  import FooterCopyright from "./footer-copyright.svelte"
  import FooterFrame from "./footer-frame.svelte"
  import FooterLinks from "./footer-links.svelte"

  const defaultLinks = [
    {
      ...footerResources.components,
      description: "Find examples of each component.",
    },
    {
      ...footerResources.stylex,
      description: "Learn to compose styles with StyleX.",
    },
    {
      ...footerResources.accessibility,
      description: "Read the web accessibility standards.",
    },
    {
      ...footerResources.releases,
      description: "Check what changed in each release.",
    },
  ]

  const styles = {
    layout: "yp-block-footer-07-layout",
    identity: "yp-block-footer-07-identity",
    links: "yp-block-footer-07-links",
    link: "yp-block-footer-07-link",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    links = defaultLinks,
  }: FooterIdentity & { links?: readonly FooterLink[] } = $props()
</script>

<FooterFrame>
  <Grid class={styles.layout}>
    <Stack class={styles.identity}>
      <FooterBrand {brand} {homeHref} /><FooterCopyright {brand} />
    </Stack><FooterLinks
      label="Resources"
      title="Resources"
      {links}
      linkClass={styles.link}
      class={styles.links}
    />
  </Grid>
</FooterFrame>

<style>
  :global(.yp-block-footer-07-layout) {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    gap: calc(var(--spacing) * 8);
  }

  @container acme-footer (min-width: 44rem) {
    :global(.yp-block-footer-07-layout) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
    }
  }

  :global(.yp-block-footer-07-identity) {
    align-items: start;
    gap: calc(var(--spacing) * 2);
  }

  :global(.yp-block-footer-07-links) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: calc(var(--spacing) * 5);
  }

  :global(.yp-block-footer-07-link) {
    font-weight: 600;
  }
</style>
