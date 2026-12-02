<script lang="ts">
  import type { PricingOffer } from "./pricing-shared"
  import "./pricing-shared.css"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { pricingStyles, styles } from "./pricing-shared"

  let { price, period }: Pick<PricingOffer, "price" | "period"> = $props()
</script>

<Text>
  <span class={styles.amount}>{price}</span>{#if period}<span
      class={pricingStyles.muted}
    >
      {period}
    </span>{/if}
</Text>
