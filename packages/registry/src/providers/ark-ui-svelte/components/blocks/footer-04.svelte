<script module lang="ts">
  import { clsx } from "clsx"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { FooterIdentity, FooterLink } from "./footer-shared"
  import "./footer-shared.css"
  import FooterAnchor from "./footer-anchor.svelte"
  import FooterBrand from "./footer-brand.svelte"
  import FooterCopyright from "./footer-copyright.svelte"
  import FooterFrame from "./footer-frame.svelte"
  import FooterLinks from "./footer-links.svelte"
  import { footerResources, footerStyles } from "./footer-shared"

  const defaultLinks = [footerResources.source, footerResources.releases]

  const styles = {
    intro: "yp-block-footer-04-intro",
    action: "yp-block-footer-04-action",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    heading = "Find your next component",
    description = "Browse examples and copy the source into your project.",
    action = footerResources.components,
    links = defaultLinks,
  }: FooterIdentity & {
    heading?: string
    description?: string
    action?: FooterLink | null
    links?: readonly FooterLink[]
  } = $props()
</script>

<FooterFrame>
  <Stack>
    <Flex class={clsx(footerStyles.row, footerStyles.panel)}>
      <Stack class={styles.intro}>
        <h2 class={footerStyles.heading}>{heading}</h2>
        <Text class={footerStyles.note}>{description}</Text>
      </Stack>{#if action}<FooterAnchor
          link={action}
          class={styles.action}
        />{/if}
    </Flex><Flex class={footerStyles.row}>
      <FooterBrand {brand} {homeHref} /><FooterLinks
        label="Footer"
        {links}
        inline
      /><FooterCopyright {brand} />
    </Flex>
  </Stack>
</FooterFrame>

<style>
  :global(.yp-block-footer-04-intro) {
    gap: var(--spacing);
  }

  :global(.yp-block-footer-04-action) {
    background-color: var(--primary);
    color: var(--primary-foreground);
    border-radius: var(--radius);
    font-weight: 600;
    padding: calc(var(--spacing) * 3) calc(var(--spacing) * 4);
    text-decoration-color: var(--primary-foreground);
  }
</style>
