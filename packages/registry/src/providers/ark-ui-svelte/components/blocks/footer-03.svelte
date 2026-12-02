<script module lang="ts">
  import { clsx } from "clsx"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { FooterGroup, FooterIdentity } from "./footer-shared"
  import "./footer-shared.css"
  import FooterBrand from "./footer-brand.svelte"
  import FooterCopyright from "./footer-copyright.svelte"
  import FooterFrame from "./footer-frame.svelte"
  import FooterLinks from "./footer-links.svelte"
  import { footerResources, footerStyles } from "./footer-shared"

  const defaultGroups = [
    {
      title: "Product",
      links: [footerResources.overview, footerResources.components],
    },
    {
      title: "Project",
      links: [footerResources.source, footerResources.releases],
    },
    {
      title: "Standards",
      links: [footerResources.accessibility, footerResources.stylex],
    },
  ]

  const styles = {
    layout: "yp-block-footer-03-layout",
    intro: "yp-block-footer-03-intro",
    footer: "yp-block-footer-03-footer",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    description = "Build interfaces with components your team can own and adapt.",
    groups = defaultGroups,
  }: FooterIdentity & {
    description?: string
    groups?: readonly FooterGroup[]
  } = $props()
</script>

<FooterFrame>
  <Grid class={styles.layout}>
    <Stack class={styles.intro}>
      <FooterBrand {brand} {homeHref} /><Text class={footerStyles.note}>
        {description}
      </Text>
    </Stack><Grid class={footerStyles.directory}>
      {#each groups as { title, links } (title)}
        <FooterLinks label={title} {title} {links} />
      {/each}
    </Grid>
  </Grid><Stack class={clsx(footerStyles.divided, styles.footer)}>
    <FooterCopyright {brand} />
  </Stack>
</FooterFrame>

<style>
  :global(.yp-block-footer-03-layout) {
    align-items: start;
    grid-template-columns: minmax(0, 1fr);
    gap: calc(var(--spacing) * 8);
  }

  @container acme-footer (min-width: 42rem) {
    :global(.yp-block-footer-03-layout) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    }
  }

  :global(.yp-block-footer-03-intro) {
    align-items: start;
    max-inline-size: 32ch;
  }

  :global(.yp-block-footer-03-footer) {
    margin-block-start: calc(var(--spacing) * 8);
  }
</style>
