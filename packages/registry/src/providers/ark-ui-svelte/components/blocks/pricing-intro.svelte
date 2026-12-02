<script lang="ts">
  import { clsx } from "clsx"
  import type { PricingIntroProps } from "./pricing-shared"
  import "./pricing-shared.css"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { pricingStyles, styles } from "./pricing-shared"

  let {
    heading,
    description,
    centered = false,
  }: Required<PricingIntroProps> & { centered?: boolean } = $props()
</script>

<Stack class={clsx(styles.intro, centered && styles.centered)}>
  <h2 class={styles.heading}>{heading}</h2>
  <Text class={pricingStyles.muted}>{description}</Text>
</Stack>
