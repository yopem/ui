<script module lang="ts">
  import { clsx } from "clsx"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { PricingIntroProps, PricingPlan } from "./pricing-shared"
  import "./pricing-shared.css"
  import PricingActionLink from "./pricing-action-link.svelte"
  import PricingAmount from "./pricing-amount.svelte"
  import PricingFeatures from "./pricing-features.svelte"
  import PricingFrame from "./pricing-frame.svelte"
  import PricingIntro from "./pricing-intro.svelte"
  import { pricingStyles } from "./pricing-shared"

  export const enterprisePlan = {
    name: "Enterprise",
    price: "Custom pricing",
    description: "Get a quote for your organization.",
    features: ["Single sign-on", "Audit logs", "Dedicated account manager"],
    action: { label: "Contact sales", href: "/contact?topic=enterprise" },
  } satisfies PricingPlan

  const styles = {
    layout: "yp-block-pricing-05-layout",
  }
</script>

<script lang="ts">
  let {
    heading = "A plan for your organization",
    description = "Set access controls and get help with setup.",
    plan = enterprisePlan,
  }: PricingIntroProps & { plan?: PricingPlan } = $props()
</script>

<PricingFrame {heading}>
  <Grid class={clsx(pricingStyles.panel, styles.layout)}>
    <Stack>
      <PricingIntro {heading} {description} /><PricingFeatures
        features={plan.features}
      />
    </Stack><Stack class={pricingStyles.panel}>
      <h3 class={pricingStyles.name}>{plan.name}</h3>
      <PricingAmount price={plan.price} period={plan.period} /><Text
        class={pricingStyles.muted}
      >
        {plan.description}
      </Text><PricingActionLink action={plan.action} primary />
    </Stack>
  </Grid>
</PricingFrame>

<style>
  :global(.yp-block-pricing-05-layout) {
    align-items: center;
    background-color: var(--muted);
    gap: calc(var(--spacing) * 8);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  }
</style>
