<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import type { PricingIntroProps, PricingPlan } from "./pricing-shared"
  import "./pricing-shared.css"
  import PricingCard from "./pricing-card.svelte"
  import PricingFrame from "./pricing-frame.svelte"
  import PricingIntro from "./pricing-intro.svelte"
  import { scalePlan, starterPlan, teamPlan } from "./pricing-shared"

  const defaultPlans = [starterPlan, teamPlan, scalePlan] as const

  const styles = {
    layout: "yp-block-pricing-03-layout",
    plans: "yp-block-pricing-03-plans",
  }
</script>

<script lang="ts">
  let {
    heading = "Find your plan",
    description = "Start with one workspace or choose more room for your team.",
    plans = defaultPlans,
    featuredLabel = "Most popular",
  }: PricingIntroProps & {
    plans?: readonly [PricingPlan, PricingPlan, PricingPlan]
    featuredLabel?: string
  } = $props()
</script>

<PricingFrame {heading}>
  <Stack class={styles.layout}>
    <PricingIntro {heading} {description} centered /><Grid class={styles.plans}>
      <PricingCard plan={plans[0]} /><PricingCard
        plan={plans[1]}
        badge={featuredLabel}
        primary
      /><PricingCard plan={plans[2]} />
    </Grid>
  </Stack>
</PricingFrame>

<style>
  :global(.yp-block-pricing-03-layout) {
    gap: calc(var(--spacing) * 8);
  }

  :global(.yp-block-pricing-03-plans) {
    gap: calc(var(--spacing) * 4);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  }
</style>
