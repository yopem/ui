<script module lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import type { FooterIdentity, FooterLink } from "./footer-shared"
  import "./footer-shared.css"
  import FooterBrand from "./footer-brand.svelte"
  import FooterCopyright from "./footer-copyright.svelte"
  import FooterFrame from "./footer-frame.svelte"
  import FooterLinks from "./footer-links.svelte"
  import { footerResources, footerStyles } from "./footer-shared"

  const defaultLinks = [footerResources.components, footerResources.source]
</script>

<script lang="ts">
  let {
    brand,
    homeHref,
    links = defaultLinks,
  }: FooterIdentity & { links?: readonly FooterLink[] } = $props()
</script>

<FooterFrame>
  <Flex class={footerStyles.row}>
    <FooterBrand {brand} {homeHref} /><FooterLinks
      label="Footer"
      {links}
      inline
    /><FooterCopyright {brand} />
  </Flex>
</FooterFrame>
