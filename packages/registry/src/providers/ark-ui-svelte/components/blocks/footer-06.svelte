<script module lang="ts">
  import { clsx } from "clsx"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { FooterGroup, FooterIdentity, FooterLink } from "./footer-shared"
  import "./footer-shared.css"
  import FooterAnchor from "./footer-anchor.svelte"
  import FooterBrand from "./footer-brand.svelte"
  import FooterCopyright from "./footer-copyright.svelte"
  import FooterFrame from "./footer-frame.svelte"
  import FooterLinks from "./footer-links.svelte"
  import { footerResources, footerStyles } from "./footer-shared"

  const defaultGroups = [
    {
      title: "Browse",
      links: [footerResources.overview, footerResources.components],
    },
    {
      title: "Follow updates",
      links: [footerResources.source, footerResources.releases],
    },
  ]

  const styles = {
    layout: "yp-block-footer-06-layout",
    panel: "yp-block-footer-06-panel",
    frame: "yp-block-footer-06-frame",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    groups = defaultGroups,
    supportHeading = "Need help?",
    supportDescription = "Tell the maintainers what went wrong.",
    supportLink = footerResources.issues,
  }: FooterIdentity & {
    groups?: readonly FooterGroup[]
    supportHeading?: string
    supportDescription?: string
    supportLink?: FooterLink | null
  } = $props()
</script>

<FooterFrame>
  <Stack class={styles.frame}>
    <Grid class={styles.layout}>
      <Grid class={footerStyles.directory}>
        {#each groups as { title, links } (title)}
          <FooterLinks label={title} {title} {links} />
        {/each}
      </Grid><Stack class={clsx(footerStyles.panel, styles.panel)}>
        <h2 class={footerStyles.heading}>{supportHeading}</h2>
        <Text class={footerStyles.note}>
          {supportDescription}
        </Text>{#if supportLink}<FooterAnchor link={supportLink} />{/if}
      </Stack>
    </Grid><Flex class={clsx(footerStyles.divided, footerStyles.row)}>
      <FooterBrand {brand} {homeHref} /><FooterCopyright {brand} />
    </Flex>
  </Stack>
</FooterFrame>

<style>
  :global(.yp-block-footer-06-layout) {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    gap: calc(var(--spacing) * 8);
  }

  @container acme-footer (min-width: 40rem) {
    :global(.yp-block-footer-06-layout) {
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    }
  }

  :global(.yp-block-footer-06-panel) {
    align-items: start;
    gap: calc(var(--spacing) * 2);
  }

  :global(.yp-block-footer-06-frame) {
    gap: calc(var(--spacing) * 8);
  }
</style>
