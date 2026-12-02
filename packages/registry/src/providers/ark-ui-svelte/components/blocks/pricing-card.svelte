<script lang="ts">
  import { clsx } from "clsx"
  import type { PricingPlan } from "./pricing-shared"
  import "./pricing-shared.css"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import PricingAmount from "./pricing-amount.svelte"
  import PricingFeatures from "./pricing-features.svelte"
  import PricingActionLink from "./pricing-action-link.svelte"
  import { pricingStyles, styles } from "./pricing-shared"

  let {
    plan,
    badge,
    primary = false,
  }: {
    plan: PricingPlan
    badge?: string
    primary?: boolean
  } = $props()
</script>

<Stack class={clsx(pricingStyles.panel, badge ? styles.featured : null)}>
  <Stack class={styles.intro}>
    <h3 class={pricingStyles.name}>{plan.name}</h3>
    {#if badge}<Text class={styles.badge}>{badge}</Text>{/if}<Text
      class={pricingStyles.muted}
    >
      {plan.description}
    </Text>
  </Stack><PricingAmount price={plan.price} period={plan.period} /><Stack
    class={styles.cardBody}
  >
    <PricingFeatures features={plan.features} />
  </Stack><PricingActionLink action={plan.action} {primary} />
</Stack>
