<script lang="ts">
  import type { FooterIdentity } from "./footer-shared"
  import "./footer-shared.css"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { footerStyles } from "./footer-shared"

  let { brand = "Acme Inc." }: Pick<FooterIdentity, "brand"> = $props()
</script>

<Text class={footerStyles.note}>© {brand}</Text>
