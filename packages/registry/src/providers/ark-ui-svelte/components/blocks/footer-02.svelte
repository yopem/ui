<script module lang="ts">
  import { clsx } from "clsx"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { FooterIdentity, FooterLink } from "./footer-shared"
  import "./footer-shared.css"
  import FooterBrand from "./footer-brand.svelte"
  import FooterCopyright from "./footer-copyright.svelte"
  import FooterFrame from "./footer-frame.svelte"
  import FooterLinks from "./footer-links.svelte"
  import { footerResources, footerStyles } from "./footer-shared"

  const defaultLinks = [
    footerResources.overview,
    footerResources.components,
    footerResources.source,
  ]

  const styles = {
    stack: "yp-block-footer-02-stack",
    links: "yp-block-footer-02-links",
    description: "yp-block-footer-02-description",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    description = "Tools for building clear, accessible interfaces.",
    links = defaultLinks,
  }: FooterIdentity & {
    description?: string
    links?: readonly FooterLink[]
  } = $props()
</script>

<FooterFrame>
  <Stack class={styles.stack}>
    <FooterBrand {brand} {homeHref} /><Text
      class={clsx(footerStyles.note, styles.description)}
    >
      {description}
    </Text><FooterLinks
      label="Footer"
      {links}
      inline
      class={styles.links}
    /><FooterCopyright {brand} />
  </Stack>
</FooterFrame>

<style>
  :global(.yp-block-footer-02-stack) {
    align-items: center;
    padding-block: calc(var(--spacing) * 6);
    text-align: center;
  }

  :global(.yp-block-footer-02-links) {
    justify-content: center;
  }

  :global(.yp-block-footer-02-description) {
    max-inline-size: 32ch;
  }
</style>
