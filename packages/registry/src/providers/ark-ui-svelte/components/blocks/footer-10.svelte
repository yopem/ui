<script module lang="ts">
  import { clsx } from "clsx"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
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
    footerResources.issues,
  ]

  const defaultLegalLinks = [
    {
      label: "GitHub Privacy",
      href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
    },
    {
      label: "GitHub Terms",
      href: "https://docs.github.com/en/site-policy/github-terms/github-terms-of-service",
    },
  ]

  const styles = {
    frame: "yp-block-footer-10-frame",
    main: "yp-block-footer-10-main",
    legal: "yp-block-footer-10-legal",
  }
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    links = defaultLinks,
    legalLinks = defaultLegalLinks,
  }: FooterIdentity & {
    links?: readonly FooterLink[]
    legalLinks?: readonly FooterLink[]
  } = $props()
</script>

<FooterFrame class={styles.frame}>
  <Stack>
    <Flex class={clsx(footerStyles.row, styles.main)}>
      <FooterBrand {brand} {homeHref} /><FooterLinks
        label="Footer"
        {links}
        inline
      />
    </Flex><Flex class={clsx(footerStyles.row, styles.legal)}>
      <FooterCopyright {brand} /><FooterLinks
        label="Legal"
        links={legalLinks}
        inline
      />
    </Flex>
  </Stack>
</FooterFrame>

<style>
  :global(.yp-block-footer-10-frame) {
    padding-block-end: 0;
  }

  :global(.yp-block-footer-10-main) {
    padding-block-end: calc(var(--spacing) * 4);
  }

  :global(.yp-block-footer-10-legal) {
    background-color: var(--muted);
    border-block-start: 1px solid var(--border);
    margin-inline: calc(var(--spacing) * -4);
    padding-block: calc(var(--spacing) * 3);
    padding-inline: calc(var(--spacing) * 4);
    row-gap: var(--spacing);
  }
</style>
