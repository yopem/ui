<script module lang="ts">
  import { clsx } from "clsx"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import type { FooterGroup, FooterIdentity } from "./footer-shared"
  import "./footer-shared.css"
  import FooterBrand from "./footer-brand.svelte"
  import FooterCopyright from "./footer-copyright.svelte"
  import FooterFrame from "./footer-frame.svelte"
  import FooterLinks from "./footer-links.svelte"
  import { footerResources, footerStyles } from "./footer-shared"

  const defaultGroups = [
    {
      title: "Explore",
      links: [footerResources.overview, footerResources.components],
    },
    {
      title: "Follow the project",
      links: [footerResources.releases, footerResources.source],
    },
    {
      title: "Get help",
      links: [footerResources.issues, footerResources.accessibility],
    },
  ]

  const styles = {
    layout: "yp-block-footer-05-layout",
    signature: "yp-block-footer-05-signature",
    wordmark: "yp-block-footer-05-wordmark",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    groups = defaultGroups,
  }: FooterIdentity & { groups?: readonly FooterGroup[] } = $props()
</script>

<FooterFrame>
  <Stack class={styles.layout}>
    <Grid class={footerStyles.directory}>
      {#each groups as { title, links } (title)}
        <FooterLinks label={title} {title} {links} />
      {/each}
    </Grid><Stack class={clsx(footerStyles.divided, styles.signature)}>
      <FooterBrand {brand} {homeHref} class={styles.wordmark} /><FooterCopyright
        {brand}
      />
    </Stack>
  </Stack>
</FooterFrame>

<style>
  :global(.yp-block-footer-05-layout) {
    gap: calc(var(--spacing) * 8);
  }

  :global(.yp-block-footer-05-signature) {
    align-items: start;
  }

  :global(.yp-block-footer-05-wordmark) {
    font-size: clamp(2rem, 11cqi, 8rem);
    font-weight: 600;
    letter-spacing: -0.065em;
    line-height: 1;
  }
</style>
