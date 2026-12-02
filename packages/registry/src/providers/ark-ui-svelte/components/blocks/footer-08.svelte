<script module lang="ts">
  import { clsx } from "clsx"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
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
    footerResources.source,
    footerResources.issues,
    footerResources.releases,
  ]

  const styles = {
    links: "yp-block-footer-08-links",
    card: "yp-block-footer-08-card",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    heading = "Work with the community",
    description = "Read the source, share feedback, or follow releases.",
    links = defaultLinks,
  }: FooterIdentity & {
    heading?: string
    description?: string
    links?: readonly FooterLink[]
  } = $props()
</script>

<FooterFrame>
  <Stack>
    <Stack>
      <h2 class={footerStyles.heading}>{heading}</h2>
      <Text class={footerStyles.note}>{description}</Text>
    </Stack><FooterLinks
      label="Community"
      {links}
      linkClass={styles.card}
      class={styles.links}
    /><Flex class={clsx(footerStyles.divided, footerStyles.row)}>
      <FooterBrand {brand} {homeHref} /><FooterCopyright {brand} />
    </Flex>
  </Stack>
</FooterFrame>

<style>
  :global(.yp-block-footer-08-links) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
    gap: calc(var(--spacing) * 3);
  }

  :global(.yp-block-footer-08-card) {
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background-color: var(--card);
    inline-size: 100%;
    min-block-size: 3.5rem;
    padding-inline: calc(var(--spacing) * 4);
    font-weight: 600;
  }

  :global(.yp-block-footer-08-card):hover {
    background-color: var(--accent);
  }
</style>
